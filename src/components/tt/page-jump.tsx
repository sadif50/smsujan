'use client'

import { useEffect, useRef, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { routeForPage } from '@/constants'
import { withLocale } from '@/lib/seo'
import { cn } from '@/lib/utils'

/**
 * Keying a page number.
 *
 * This is teletext's entire input model, so it is a real control here rather
 * than a costume: three digits routes you. Typing a digit anywhere on the
 * page that is not already a text field focuses this input and starts the
 * code, which is exactly how a receiver behaves. Escape clears it.
 *
 * It stays a labelled `<input inputmode="numeric">` underneath, so keyboard
 * and screen-reader users get an ordinary field and the navigation links in
 * the bar remain the primary, non-clever route.
 */
export function PageJump({ className }: { className?: string }) {
  const [code, setCode] = useState('')
  const [status, setStatus] = useState<'idle' | 'bad'>('idle')
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const locale = useLocale()
  const t = useTranslations()

  // A digit pressed anywhere starts a page code, unless the reader is already
  // typing into something.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null
      const tag = target?.tagName
      const typing =
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        target?.isContentEditable === true

      if (event.key === 'Escape' && document.activeElement === inputRef.current) {
        setCode('')
        setStatus('idle')
        inputRef.current?.blur()
        return
      }

      if (typing) return
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (!/^[0-9]$/.test(event.key)) return

      event.preventDefault()
      setStatus('idle')
      setCode(event.key)
      inputRef.current?.focus()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  // Three digits is a complete address — route as soon as one is keyed.
  useEffect(() => {
    if (code.length !== 3) return

    const route = routeForPage(Number(code))
    if (route === null) {
      setStatus('bad')
      const id = window.setTimeout(() => {
        setCode('')
        setStatus('idle')
      }, 1100)
      return () => {
        window.clearTimeout(id)
      }
    }

    router.push(withLocale(route, locale))
    setCode('')
  }, [code, locale, router])

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <label
        htmlFor="tt-page-jump"
        className="text-cell font-bold uppercase tracking-[0.12em] text-tt-nav-fg/80"
      >
        {t('teletext.page-jump.label')}
      </label>
      <input
        ref={inputRef}
        id="tt-page-jump"
        type="text"
        inputMode="numeric"
        autoComplete="off"
        maxLength={3}
        value={code}
        onChange={(event) => {
          setStatus('idle')
          setCode(event.target.value.replace(/[^0-9]/g, '').slice(0, 3))
        }}
        placeholder="___"
        aria-describedby="tt-page-jump-hint"
        aria-invalid={status === 'bad'}
        className={cn(
          'w-[4.5ch] bg-transparent px-1 py-0.5 text-center text-xs font-bold tracking-[0.2em] tabular-nums',
          'border border-tt-nav-fg/45 text-tt-nav-fg placeholder:text-tt-nav-fg/40',
          'focus:border-tt-field-yellow focus:text-tt-field-yellow focus:outline-none',
          status === 'bad' && 'border-tt-field-red text-tt-field-red'
        )}
      />
      <span id="tt-page-jump-hint" className="sr-only">
        {t('teletext.page-jump.hint')}
      </span>
      <span
        role="status"
        aria-live="polite"
        className={cn(
          'text-cell font-bold uppercase tracking-[0.1em]',
          status === 'bad' ? 'text-tt-field-red' : 'sr-only'
        )}
      >
        {status === 'bad' ? t('teletext.page-jump.not-found') : ''}
      </span>
    </div>
  )
}
