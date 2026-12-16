'use client'

import { content } from './content'

type Props = {
  value: string
  busy: boolean
  onChange: (value: string) => void
  onGenerate: () => void
  onImprove: () => void
}

export default function SummaryForm({ value, busy, onChange, onGenerate, onImprove }: Props) {
  return (
    <>
      <label className="field">
        <span>{content.summary}</span>
        <textarea rows={9} value={value} onChange={(event) => onChange(event.target.value)} placeholder="Write a concise introduction to your experience, strengths and goals." />
      </label>
      <div className="inline-actions">
        <button className="button button-soft" onClick={onGenerate} disabled={busy}>✦ {content.generate}</button>
        <button className="text-action" onClick={onImprove} disabled={busy}>{content.improve} ↗</button>
      </div>
    </>
  )
}
