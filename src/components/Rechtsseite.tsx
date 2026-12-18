import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

/** Gemeinsamer Rahmen von Impressum, Datenschutz und Nutzungsbedingungen. */
export function Rechtsseite({ titel, unterzeile, children }: { titel: string; unterzeile: string; children: ReactNode }) {
  return (
    <div
      className="min-h-dvh bg-background pb-16"
      style={{ paddingTop: 'max(24px, calc(env(safe-area-inset-top, 0px) + 18px))' }}
    >
      <div className="mx-auto max-w-[760px] px-4 lg:px-6">
        <Link to="/" className="tap-44 press-sm -ml-0.5 mb-3 inline-flex items-center gap-1 text-[14px] font-medium text-text-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Startseite
        </Link>
        <h1 className="text-[28px] font-bold text-text-primary">{titel}</h1>
        <p className="mt-0.5 text-[13px] text-text-secondary">{unterzeile}</p>
        {children}
      </div>
    </div>
  )
}
