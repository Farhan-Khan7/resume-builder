'use client'

import { useEffect, useState, type FormEvent } from 'react'
import AuthModal from './components/AuthModal'
import ClosingSection from './components/ClosingSection'
import { content } from './components/content'
import FeatureSection from './components/FeatureSection'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import ResumeEditor from './components/ResumeEditor'
import ResumeTypesSection from './components/ResumeTypesSection'
import type { AuthMode, EditorSection, Resume, Theme, User } from './components/types'
import { emptyResume } from './components/types'

type ApiResult = { success: boolean; message: string; data?: Record<string, unknown> }

export default function Home() {
    const [theme, setTheme] = useState<Theme>('light')
    const [authMode, setAuthMode] = useState<AuthMode | null>(null)
    const [user, setUser] = useState<User | null>(null)
    const [resume, setResume] = useState<Resume>(emptyResume)
    const [section, setSection] = useState<EditorSection>('summary')
    const [busy, setBusy] = useState(false)
    const [notice, setNotice] = useState('')
    const [error, setError] = useState('')
    const [showEditor, setShowEditor] = useState(false)

    useEffect(() => {
        const savedTheme = (localStorage.getItem('rireki_theme') || localStorage.getItem('ma_theme')) as Theme | null
        const savedUser = localStorage.getItem('rireki_user') || localStorage.getItem('ma_user')
        const timer = window.setTimeout(() => {
            if (savedTheme) setTheme(savedTheme)
            if (savedUser) {
                try { setUser(JSON.parse(savedUser) as User) } catch { localStorage.removeItem('rireki_user') }
            }
        }, 0)
        return () => window.clearTimeout(timer)
    }, [])

    useEffect(() => {
        document.documentElement.dataset.theme = theme
        document.documentElement.lang = 'en'
        localStorage.setItem('rireki_theme', theme)
    }, [theme])

    async function callApi(path: string, body?: unknown, method = 'POST'): Promise<ApiResult> {
        const response = await fetch(path, {
            method,
            headers: { 'Content-Type': 'application/json' },
            ...(body ? { body: JSON.stringify(body) } : {}),
        })
        const result = await response.json() as ApiResult
        if (!response.ok || !result.success) throw new Error(result.message || 'Something went wrong')
        return result
    }

    async function handleAuthSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!authMode) return
        setBusy(true)
        setError('')

        const form = new FormData(event.currentTarget)
        const isRegistering = authMode === 'register'
        const details = isRegistering
            ? { name: form.get('name'), email: form.get('email'), password: form.get('password') }
            : { email: form.get('email'), password: form.get('password') }

        try {
            const result = await callApi(`/api/auth/${isRegistering ? 'register' : 'login'}`, details)
            const account = result.data as { name: string; email: string }
            const signedInUser = { name: account.name, email: account.email }
            setUser(signedInUser)
            localStorage.setItem('rireki_user', JSON.stringify(signedInUser))
            setAuthMode(null)
            await createResume()
        } catch (requestError) {
            setError(requestError instanceof Error ? requestError.message : 'Unable to continue')
        } finally {
            setBusy(false)
        }
    }

    async function createResume() {
        try {
            const result = await callApi('/api/resumes/create', {})
            const newResume = { ...emptyResume, ...(result.data as Partial<Resume>) }
            setResume(newResume)
            setSection('summary')
            setShowEditor(true)
            const savedIds = JSON.parse(localStorage.getItem('rireki_resume_ids') || '[]') as string[]
            localStorage.setItem('rireki_resume_ids', JSON.stringify([newResume._id, ...savedIds.filter((id) => id !== newResume._id)]))
        } catch (requestError) {
            setNotice(requestError instanceof Error ? requestError.message : 'Could not create your resume')
        }
    }

    async function saveResume() {
        if (!resume._id) return
        setBusy(true)
        try {
            await callApi(`/api/resumes/${resume._id}`, resume, 'PATCH')
            setNotice(content.saved)
        } catch {
            localStorage.setItem(`rireki_resume_${resume._id}`, JSON.stringify(resume))
            setNotice('Saved on this browser. Server update is not available yet.')
        } finally {
            setBusy(false)
            window.setTimeout(() => setNotice(''), 4000)
        }
    }

    async function runAi(endpoint: string, body: unknown, field: 'summary' | 'skills') {
        setBusy(true)
        setNotice('')
        try {
            const result = await callApi(`/api/ai/${endpoint}`, body)
            if (field === 'summary') {
                const summary = result.data?.summary || result.data?.ImprovedContent
                if (typeof summary === 'string') setResume((current) => ({ ...current, summary }))
            }
            if (field === 'skills' && Array.isArray(result.data?.skills)) {
                setResume((current) => ({ ...current, skills: result.data!.skills as string[] }))
            }
            setNotice('AI suggestion added. Review and save your changes.')
        } catch (requestError) {
            setNotice(requestError instanceof Error ? requestError.message : 'AI request failed')
        } finally {
            setBusy(false)
        }
    }

    function openAuth(mode: AuthMode) {
        setError('')
        setAuthMode(mode)
    }

    function signOut() {
        setUser(null)
        setShowEditor(false)
        localStorage.removeItem('rireki_user')
        localStorage.removeItem('ma_user')
    }

    function updatePersonalInfo(key: string, value: string) {
        setResume((current) => ({ ...current, personalInfo: { ...current.personalInfo, [key]: value } }))
    }

    return (
        <main className="app-shell">
            {showEditor ? (
                <>
                    <Header text={content} theme={theme} user={user} onThemeChange={() => setTheme((current) => current === 'light' ? 'dark' : 'light')} onSignIn={() => openAuth('login')} onSignUp={() => openAuth('register')} onHome={() => setShowEditor(false)} onOpenEditor={() => setShowEditor(true)} />
                    <ResumeEditor
                        user={user}
                        resume={resume}
                        section={section}
                        busy={busy}
                        notice={notice}
                        onSectionChange={setSection}
                        onResumeChange={setResume}
                        onSave={saveResume}
                        onSignOut={signOut}
                        onPersonalInfoChange={updatePersonalInfo}
                        onGenerateSummary={() => void runAi('generate-summary', { experienceLevel: 'Mid-level', skills: resume.skills, jobTitle: resume.title || 'Professional' }, 'summary')}
                        onImproveSummary={() => void runAi('improve-content', { content: resume.summary }, 'summary')}
                        onGenerateSkills={() => void runAi('generate-skills', { experienceLevel: 'Mid-level', jobTitle: resume.title || 'Professional' }, 'skills')}
                    />
                </>
            ) : (
                <>
                    <Header text={content} theme={theme} user={user} onThemeChange={() => setTheme((current) => current === 'light' ? 'dark' : 'light')} onSignIn={() => openAuth('login')} onSignUp={() => openAuth('register')} onHome={() => setShowEditor(false)} onOpenEditor={() => setShowEditor(true)} />
                    <Hero text={content} onCreate={() => openAuth('register')} />
                    <ResumeTypesSection text={content} onChoose={() => openAuth('register')} />
                    <FeatureSection text={content} />
                    <ClosingSection text={content} onCreate={() => openAuth('register')} />
                    <Footer text={content} />
                </>
            )}
            {notice && <div className="app-toast" role="status" aria-live="polite">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss notification">x</button></div>}
            {authMode && <AuthModal mode={authMode} busy={busy} error={error} onClose={() => setAuthMode(null)} onSwitchMode={() => { setError(''); setAuthMode(authMode === 'register' ? 'login' : 'register') }} onSubmit={handleAuthSubmit} />}
        </main>
    )
}
