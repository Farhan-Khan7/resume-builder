'use client'

import { content } from './content'
import type { EditorSection, Resume, User } from './types'
import EditorSidebar from './EditorSidebar'
import ResumeSectionForm from './ResumeSectionForm'

type Props = {
  user: User | null
  resume: Resume
  section: EditorSection
  busy: boolean
  notice: string
  onSectionChange: (section: EditorSection) => void
  onResumeChange: (resume: Resume) => void
  onSave: () => void
  onSignOut: () => void
  onPersonalInfoChange: (key: string, value: string) => void
  onGenerateSummary: () => void
  onImproveSummary: () => void
  onGenerateSkills: () => void
}

const sectionNames: Record<EditorSection, string> = {
  summary: content.summary,
  personal: content.personal,
  experience: content.experience,
  education: content.education,
  projects: content.projects,
  skills: content.skills,
}

const sectionNumbers: Record<EditorSection, string> = {
  personal: '01', summary: '02', experience: '03', education: '04', projects: '05', skills: '06',
}

export default function ResumeEditor(props: Props) {
  const { resume } = props
  const progressItems = [
    Boolean(resume.personalInfo.fullname),
    Boolean(resume.summary),
    resume.experiences.length > 0,
    resume.education.length > 0,
    resume.skills.length > 0,
  ]
  const progress = Math.round(progressItems.filter(Boolean).length / progressItems.length * 100)

  return (
    <section className="editor-layout">
      <EditorSidebar section={props.section} progress={progress} onSelect={props.onSectionChange} onSignOut={props.onSignOut} />
      <div className="editor-main">
        <div className="editor-toolbar">
          <div><span className="eyebrow">RIREKI STUDIO / 2026</span><h1>{sectionNames[props.section]}</h1></div>
          <div className="toolbar-actions">
            <span className="save-status"><i />{props.notice || 'Draft'}</span>
            <button className="button button-dark" onClick={props.onSave} disabled={props.busy}>
              {props.busy ? content.working : content.save}<span>↗</span>
            </button>
          </div>
        </div>
        <div className="editor-paper">
          <label className="field title-field">
            <span>{content.resumeTitle}</span>
            <input value={resume.title} onChange={(event) => props.onResumeChange({ ...resume, title: event.target.value })} placeholder="Product Designer — Resume" />
          </label>
          <div className="editor-divider"><span>{sectionNumbers[props.section]}</span><i /></div>
          <ResumeSectionForm
            section={props.section}
            resume={resume}
            busy={props.busy}
            onResumeChange={props.onResumeChange}
            onPersonalInfoChange={props.onPersonalInfoChange}
            onGenerateSummary={props.onGenerateSummary}
            onImproveSummary={props.onImproveSummary}
            onGenerateSkills={props.onGenerateSkills}
          />
        </div>
        <div className="editor-foot">
          <span>RIREKI / A SPACE FOR YOUR NEXT CHAPTER</span>
          <span>{props.user ? `ACCOUNT / ${props.user.name.toUpperCase()}` : 'NEW DRAFT'}</span>
        </div>
      </div>
    </section>
  )
}
