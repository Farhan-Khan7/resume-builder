'use client'

import { content } from './content'
import type { Resume } from './types'

type RepeatingSection = 'experience' | 'education' | 'projects'
type Props = { section: RepeatingSection; resume: Resume; onChange: (resume: Resume) => void }
type Field = { key: string; label: string; multiline?: boolean }

function getFields(section: RepeatingSection): Field[] {
  if (section === 'experience') {
    return [
      { key: 'position', label: content.job },
      { key: 'company', label: content.company },
      { key: 'startDate', label: content.startDate },
      { key: 'endDate', label: content.endDate },
      { key: 'description', label: content.description, multiline: true },
    ]
  }

  if (section === 'education') {
    return [
      { key: 'institution', label: content.institution },
      { key: 'degree', label: content.degree },
      { key: 'startDate', label: content.startDate },
      { key: 'endDate', label: content.endDate },
    ]
  }

  return [
    { key: 'title', label: content.project },
    { key: 'techStack', label: content.tech },
    { key: 'description', label: content.description, multiline: true },
  ]
}

function getItems(resume: Resume, section: RepeatingSection) {
  if (section === 'experience') return resume.experiences
  if (section === 'education') return resume.education
  return resume.projects
}

export default function RepeatableSectionForm({ section, resume, onChange }: Props) {
  const items = getItems(resume, section)
  const fields = getFields(section)

  function addItem() {
    if (section === 'experience') onChange({ ...resume, experiences: [...resume.experiences, { company: '', position: '', startDate: '', endDate: '', description: '' }] })
    if (section === 'education') onChange({ ...resume, education: [...resume.education, { institution: '', degree: '', startDate: '', endDate: '' }] })
    if (section === 'projects') onChange({ ...resume, projects: [...resume.projects, { title: '', description: '', techStack: [] }] })
  }

  function updateItem(index: number, field: string, value: string) {
    if (section === 'experience') {
      const experiences = resume.experiences.map((item, itemIndex) => itemIndex === index ? { ...item, [field]: value } : item)
      onChange({ ...resume, experiences })
    }
    if (section === 'education') {
      const education = resume.education.map((item, itemIndex) => itemIndex === index ? { ...item, [field]: value } : item)
      onChange({ ...resume, education })
    }
    if (section === 'projects') {
      const projects = resume.projects.map((item, itemIndex) => {
        if (itemIndex !== index) return item
        if (field === 'techStack') return { ...item, techStack: value.split(',').map((skill) => skill.trim()).filter(Boolean) }
        return { ...item, [field]: value }
      })
      onChange({ ...resume, projects })
    }
  }

  return (
    <div className="repeat-list">
      {items.map((item, index) => (
        <div className="repeat-card" key={index}>
          <div className="form-grid">
            {fields.map((field) => {
              const value = field.key === 'techStack'
                ? ('techStack' in item ? item.techStack?.join(', ') : '') || ''
                : (item as Record<string, string | undefined>)[field.key] || ''

              return (
                <label className={`field ${field.multiline ? 'wide' : ''}`} key={field.key}>
                  <span>{field.label}</span>
                  {field.multiline ? (
                    <textarea rows={4} value={value} onChange={(event) => updateItem(index, field.key, event.target.value)} />
                  ) : (
                    <input value={value} onChange={(event) => updateItem(index, field.key, event.target.value)} />
                  )}
                </label>
              )
            })}
          </div>
        </div>
      ))}
      <button className="button button-outline" onClick={addItem}>＋ {content.add}</button>
    </div>
  )
}
