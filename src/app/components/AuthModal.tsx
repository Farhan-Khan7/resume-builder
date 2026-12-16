'use client'

import type { FormEvent } from 'react'
import { content } from './content'
import type { AuthMode } from './types'

type Props = {
  mode: AuthMode
  busy: boolean
  error: string
  onClose: () => void
  onSwitchMode: () => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export default function AuthModal({ mode, busy, error, onClose, onSwitchMode, onSubmit }: Props) {
  const isRegistering = mode === 'register'

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <div className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <button className="modal-close" onClick={onClose}>{content.close} ×</button>
        <div className="auth-art">
          <div className="auth-sun" /><div className="auth-mountain" /><div className="auth-gate">R</div>
          <span className="auth-label">A thoughtful next step.</span>
        </div>
        <div className="auth-content">
          <div className="eyebrow">{content.authentication} / RIREKI STUDIO</div>
          <h2 id="auth-title">{isRegistering ? content.createAccount : content.welcome}</h2>
          <p>{isRegistering ? content.registerIntro : content.loginIntro}</p>
          <form onSubmit={onSubmit}>
            {isRegistering && <label className="field"><span>{content.name}</span><input name="name" required autoComplete="name" placeholder="Akari Tanaka" /></label>}
            <label className="field"><span>{content.email}</span><input type="email" name="email" required autoComplete="email" placeholder="you@example.com" /></label>
            <label className="field"><span>{content.password}</span><input type="password" name="password" required minLength={6} autoComplete={isRegistering ? 'new-password' : 'current-password'} placeholder="••••••••" /></label>
            {error && <div className="form-notice">{error}</div>}
            <button className="button button-dark auth-submit" type="submit" disabled={busy}>
              {busy ? content.working : isRegistering ? content.createAccount : content.login}<span>↗</span>
            </button>
          </form>
          <div className="auth-switch">
            {isRegistering ? content.haveAccount : content.newHere}
            <button onClick={onSwitchMode}>{isRegistering ? content.login : content.createAccount}</button>
          </div>
          <div className="auth-foot">🔒 {content.privacy}</div>
        </div>
      </div>
    </div>
  )
}
