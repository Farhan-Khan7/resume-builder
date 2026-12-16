'use client'

import type { Content } from './content'
import type { Theme, User } from './types'

type Props = {
  text: Content
  theme: Theme
  user: User | null
  onThemeChange: () => void
  onSignIn: () => void
  onSignUp: () => void
  onHome: () => void
  onOpenEditor: () => void
}

export default function Header({ text, theme, user, onThemeChange, onSignIn, onSignUp, onHome, onOpenEditor }: Props) {
  return (
    <header className="topbar">
      <a className="brand" href="#top" onClick={onHome}>
        <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40" focusable="false"><path d="M7 11h26M10 15h20M13 15v17m14-17v17M8 33h24" /></svg></span>
        <span>RIREKI<small>{text.nav}</small></span>
      </a>
      <nav className="main-nav">
        <a href="#studio">{text.templates}</a>
        <a href="#about">{text.howItWorks}</a>
      </nav>
      <div className="top-actions">
        <button className="icon-button theme-toggle" onClick={onThemeChange} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
          {theme === 'light' ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>}
          <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
        </button>
        {user ? (
          <button className="button button-outline top-login" onClick={onOpenEditor}>{user.name.split(' ')[0]} &rarr;</button>
        ) : (
          <>
            <button className="text-action top-login" onClick={onSignIn}>{text.signIn}</button>
            <button className="button button-dark top-cta" onClick={onSignUp}>{text.start}<span>&rarr;</span></button>
          </>
        )}
      </div>
    </header>
  )
}
