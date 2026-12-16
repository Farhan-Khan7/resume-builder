import type { Content } from './content'

export default function FeatureSection({ text }: { text: Content }) {
  return (
    <section className="studio-section" id="about">
      <div className="section-heading">
        <div><div className="eyebrow">01 / THE STUDIO</div><h2>{text.craft}</h2></div>
        <p>{text.craftText}</p>
      </div>
      <div className="bento-grid">
        <article className="bento-card bento-warm">
          <div className="card-top"><span>01</span><span>YOUR DETAILS</span></div>
          <div className="profile-art"><div className="profile-orbit orbit-a" /><div className="profile-orbit orbit-b" /><span>*</span><small>YOUR STORY</small></div>
          <h3>{text.personal}</h3><p>Make a strong first impression with the details that matter.</p><span className="card-arrow">&rarr;</span>
        </article>
        <article className="bento-card bento-paper">
          <div className="card-top"><span>02</span><span>YOUR EXPERIENCE</span></div>
          <div className="timeline-art"><i /><i /><i /><b>2026</b><b>2023</b><b>2020</b></div>
          <h3>{text.experience} &amp; {text.projects}</h3><p>Turn the work you have done into a story people remember.</p><span className="card-arrow">&rarr;</span>
        </article>
        <article className="bento-card bento-red">
          <div className="card-top"><span>03</span><span>FIND YOUR WORDS</span></div>
          <div className="ai-art"><span>*</span><i>+</i><b>AI</b></div>
          <h3>Find the right words.</h3><p>Get a thoughtful first draft with built-in AI writing tools.</p><span className="card-arrow">&rarr;</span>
        </article>
        <article className="bento-card bento-ink">
          <div className="card-top"><span>04</span><span>ATS READY</span></div>
          <div className="score-art"><div className="score-ring">98<small>ATS</small></div><div><b>Clarity</b><i /><b>Structure</b><i /><b>Impact</b><i /></div></div>
          <h3>{text.score}</h3><p>Keep the layout clean, clear and ready for the next opportunity.</p><span className="card-arrow">&rarr;</span>
        </article>
      </div>
    </section>
  )
}
