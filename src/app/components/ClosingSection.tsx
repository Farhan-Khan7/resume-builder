import type { Content } from './content'

export default function ClosingSection({ text, onCreate }: { text: Content; onCreate: () => void }) {
  return (
    <section className="closing" id="about">
      <span className="closing-motif" aria-hidden="true">✳</span>
      <div className="eyebrow">A LITTLE SPACE FOR WHAT MATTERS</div>
      <h2>{text.crafted}</h2>
      <button className="button button-cream" onClick={onCreate}>{text.start}<span>↗</span></button>
    </section>
  )
}
