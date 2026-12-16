'use client'

import { content } from './content'
import type { Resume } from './types'

type Props = { resume: Resume; onChange: (key: string, value: string) => void }

const fields = [
  ['fullname', content.fullName],
  ['email', content.email],
  ['mobile', content.phone],
  ['location', content.location],
  ['linkedin', content.linkedin],
  ['github', content.github],
  ['portfolio', content.portfolio],
]

export default function PersonalInfoForm({ resume, onChange }: Props) {
  return (
    <div className="form-grid">
      {fields.map(([key, label]) => (
        <label className="field" key={key}>
          <span>{label}</span>
          <input
            value={resume.personalInfo[key as keyof Resume['personalInfo']] || ''}
            onChange={(event) => onChange(key, event.target.value)}
            placeholder={label}
          />
        </label>
      ))}
    </div>
  )
}
