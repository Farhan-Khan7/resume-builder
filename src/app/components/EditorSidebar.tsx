'use client'

import { content } from './content'
import type { EditorSection } from './types'

type Props = { section: EditorSection; progress: number; onSelect: (section: EditorSection) => void; onSignOut: () => void }

const sections: { id: EditorSection; label: string; icon: string }[] = [
  { id: 'summary', label: content.summary, icon: '☼' },
  { id: 'personal', label: content.personal, icon: '◉' },
  { id: 'experience', label: content.experience, icon: '▤' },
  { id: 'education', label: content.education, icon: '◇' },
  { id: 'projects', label: content.projects, icon: '▦' },
  { id: 'skills', label: content.skills, icon: '✳' },
]

export default function EditorSidebar({ section, progress, onSelect, onSignOut }: Props) {
  return (
    <aside className="editor-sidebar">
      <div className="sidebar-intro">
        <div className="eyebrow">YOUR WORKSPACE</div>
        <h2>{content.empty}</h2>
        <p>{content.choose}</p>
      </div>
      <div className="progress-card">
        <div className="progress-line"><span>{content.draft}</span><b>{progress}%</b></div>
        <div className="progress-track"><i style={{ width: `${progress}%` }} /></div>
        <small>{content.suggestions}</small>
      </div>
      <nav className="section-nav">
        {sections.map((item) => (
          <button className={section === item.id ? 'active' : ''} onClick={() => onSelect(item.id)} key={item.id}>
            <span>{item.icon}</span>{item.label}<i>↗</i>
          </button>
        ))}
      </nav>
      <button className="text-action sidebar-logout" onClick={onSignOut}>{content.signOut} ↗</button>
    </aside>
  )
}
