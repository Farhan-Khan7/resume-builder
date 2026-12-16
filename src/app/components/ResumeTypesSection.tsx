import type { Content } from './content'

const resumeTypes = [
  { number: '01', name: 'Classic', detail: 'A clear, timeless layout for any career path.', style: 'classic', tag: 'MOST VERSATILE' },
  { number: '02', name: 'Modern', detail: 'A confident, structured look for growing teams.', style: 'modern', tag: 'CLEAN & MODERN' },
  { number: '03', name: 'Creative', detail: 'A little more personality for creative roles.', style: 'creative', tag: 'MAKE IT YOURS' },
  { number: '04', name: 'Executive', detail: 'A polished format for your next leadership move.', style: 'executive', tag: 'BUILT TO LEAD' },
]

export default function ResumeTypesSection({ text, onChoose }: { text: Content; onChoose: () => void }) {
  return (
    <section className="resume-types-section" id="studio">
      <div className="section-heading">
        <div><div className="eyebrow">01 / FIND YOUR FORMAT</div><h2>Choose a resume style.</h2></div>
        <p>Start with a thoughtful layout, then make every detail tell your story.</p>
      </div>
      <div className="resume-types-grid">
        {resumeTypes.map((type) => (
          <button className="resume-type-card" key={type.style} onClick={onChoose} aria-label={`Create a ${type.name} resume`}>
            <div className={`resume-type-art ${type.style}`} aria-hidden="true">
              <div className="mini-resume">
                <div className="mini-resume-head"><i /><span><b /><b /></span></div>
                <div className="mini-resume-body"><div><i /><i /><i /><i /><i /><i /></div><aside><i /><i /><i /><i /></aside></div>
              </div>
            </div>
            <span className="resume-type-meta"><span>{type.number} / {type.tag}</span><span aria-hidden="true">↗</span></span>
            <span className="resume-type-name">{type.name}</span>
            <span className="resume-type-detail">{type.detail}</span>
          </button>
        ))}
      </div>
      <span className="resume-types-hint">{text.createResume} <span aria-hidden="true">→</span></span>
    </section>
  )
}
