import type { Content } from './content'

export default function Footer({ text }: { text: Content }) {
  return (
    <footer>
      <a className="brand" href="#top"><span className="brand-mark" aria-hidden="true" /><span>RIREKI<small>RESUME STUDIO</small></span></a>
      <span>Copyright 2026 RIREKI. {text.footer}</span>
      <span>Your story, beautifully structured.</span>
    </footer>
  )
}
