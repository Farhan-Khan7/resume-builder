'use client'

import type { Content } from './content'

export default function Hero({ text, onCreate }: { text: Content; onCreate: () => void }) {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <div className="eyebrow"><span className="sun-dot" />{text.eyebrow}</div>
        <h1><span>The AI resume builder</span><span>to help you land</span><span><em>more interviews.</em></span></h1>
        <p>{text.intro}</p>
        <ul className="hero-benefits">
          <li><span>✓</span>Create a professional resume with clear, practical AI feedback.</li>
          <li><span>✓</span>Improve your writing and check how well your resume reads for ATS.</li>
        </ul>
        <div className="hero-actions">
          <button className="button button-dark button-large" onClick={onCreate}>{text.createResume}<span>↗</span></button>
          <span className="hero-note-script">Made for your next chapter</span>
        </div>
        <div className="hero-note"><div className="avatars"><span>A</span><span>B</span><span>C</span></div><div><b>Thoughtful by design</b><small>{text.trusted}</small></div></div>
      </div>

      <div className="hero-visual" role="img" aria-label="Resume preview with an AI writing assistant and an ATS score">
        <div className="resume-window">
          <div className="resume-window-bar"><span className="window-dots"><i /><i /><i /></span><span className="window-tab active-tab">Resume</span><span className="window-tab">Preview</span><span className="window-toolbar" /></div>
          <div className="resume-workspace">
            <div className="resume-rail"><span>R</span><i>⌂</i><i>▤</i><i>✎</i><i>✓</i><b>ATS</b><i>↗</i></div>
            <div className="resume-paper-preview">
              <div className="resume-heading-preview"><div><b>Akari Tanaka</b><span>PRODUCT DESIGNER</span></div><i>AT</i></div>
              <div className="resume-contact-preview">Tokyo, Japan <span>·</span> akari.tanaka@email.com <span>·</span> portfolio.com</div>
              <div className="resume-columns-preview">
                <div className="resume-main-preview">
                  <section><b>PROFILE</b><i /><i /><i /></section>
                  <section><b>EXPERIENCE</b><strong>Product Designer <small>2022 — Present</small></strong><i /><i /><i /><strong>UX Designer <small>2020 — 2022</small></strong><i /><i /></section>
                  <section><b>SELECTED WORK</b><strong>Design system refresh</strong><i /><i /></section>
                </div>
                <div className="resume-side-preview"><b>STRENGTHS</b><i /><i /><i /><i /><b>TOOLS</b><i /><i /><i /><b>EDUCATION</b><i /><i /></div>
              </div>
            </div>
          </div>
        </div>
        <div className="ats-score-badge"><span className="score-ring-preview"><b>86</b><small>%</small></span><span>ATS MATCH<small>Strong profile</small></span></div>
        <div className="ai-assistant-float"><div className="float-card-title"><span>✦</span><b>AI WRITING ASSISTANT</b><i>•••</i></div><div className="float-option">✎　Improve writing</div><div className="float-option">◎　Recruiter review</div><div className="float-option">✧　ATS suggestions</div><div className="float-prompt">Polish this summary to sound clear, confident and concise.<span>↗</span></div></div>
        <div className="resume-art-caption"><span>RIREKI STUDIO</span><b>Structure your story.</b></div>
      </div>
    </section>
  )
}
