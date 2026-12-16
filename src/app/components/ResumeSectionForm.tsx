'use client'

import type { EditorSection, Resume } from './types'
import PersonalInfoForm from './PersonalInfoForm'
import RepeatableSectionForm from './RepeatableSectionForm'
import SkillsForm from './SkillsForm'
import SummaryForm from './SummaryForm'

type Props = {
  section: EditorSection
  resume: Resume
  busy: boolean
  onResumeChange: (resume: Resume) => void
  onPersonalInfoChange: (key: string, value: string) => void
  onGenerateSummary: () => void
  onImproveSummary: () => void
  onGenerateSkills: () => void
}

export default function ResumeSectionForm(props: Props) {
  const { section, resume, busy, onResumeChange } = props

  if (section === 'personal') {
    return <PersonalInfoForm resume={resume} onChange={props.onPersonalInfoChange} />
  }

  if (section === 'summary') {
    return <SummaryForm
      value={resume.summary}
      busy={busy}
      onChange={(summary) => onResumeChange({ ...resume, summary })}
      onGenerate={props.onGenerateSummary}
      onImprove={props.onImproveSummary}
    />
  }

  if (section === 'skills') {
    return <SkillsForm
      skills={resume.skills}
      busy={busy}
      onChange={(skills) => onResumeChange({ ...resume, skills })}
      onGenerate={props.onGenerateSkills}
    />
  }

  return <RepeatableSectionForm section={section} resume={resume} onChange={onResumeChange} />
}
