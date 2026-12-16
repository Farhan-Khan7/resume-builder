'use client'

import { content } from './content'

type Props = { skills: string[]; busy: boolean; onChange: (skills: string[]) => void; onGenerate: () => void }

export default function SkillsForm({ skills, busy, onChange, onGenerate }: Props) {
  return (
    <>
      <label className="field">
        <span>{content.skills}</span>
        <textarea rows={5} value={skills.join(', ')} onChange={(event) => onChange(event.target.value.split(',').map((skill) => skill.trim()).filter(Boolean))} placeholder="TypeScript, React, Product design…" />
      </label>
      <button className="button button-soft" onClick={onGenerate} disabled={busy}>✦ {content.generate}</button>
    </>
  )
}
