'use client'

import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { useToast } from '@/components/ui/use-toast'
import { getFormSchema, type FormValues } from '@/lib/validation'
import { cn } from '@/lib/utils'

/**
 * The contact form, set as teletext input rows.
 *
 * Fields are bounded cells that take a yellow border on focus, the way the
 * board's ACTIVE text input does. Errors are red and they name the problem —
 * red is this palette's alert colour and it is not spent on anything else.
 * The submit path, the Resend endpoint and the honeypot are unchanged.
 */
export function ContactForm() {
  const { toast } = useToast()
  const t = useTranslations()
  const formSchema = getFormSchema(t)

  const {
    register,
    handleSubmit,
    formState,
    watch,
    setError,
    clearErrors,
    reset
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: 'onBlur',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      message: '',
      honeypot: ''
    }
  })

  const { isSubmitting, errors } = formState

  /* Links in the message body are the spam signature this form gets hit with. */
  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === 'message' && /http|www|href/.test(value.message ?? '')) {
        setError('message', {
          type: 'manual',
          message: t('contact.form.message-watch')
        })
      } else if (name === 'message') {
        clearErrors('message')
      }
    })
    return () => {
      subscription.unsubscribe()
    }
  }, [watch, setError, clearErrors, t])

  async function onSubmit(formValues: FormValues) {
    if (formValues.honeypot) {
      toast({
        title: t('contact.form.on-submit.title'),
        description: t('contact.form.on-submit.description'),
        variant: 'destructive'
      })
      return
    }

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        body: JSON.stringify({
          firstName: formValues.firstName,
          lastName: formValues.lastName,
          email: formValues.email,
          message: formValues.message
        })
      })

      if (!response.ok) throw new Error(`Request failed: ${response.status}`)

      await response.json()
      toast({
        title: t('contact.form.ok.title'),
        description: t('contact.form.ok.description'),
        variant: 'default'
      })
      reset()
    } catch {
      toast({
        title: t('contact.form.error.title'),
        description: t('contact.form.error.description'),
        variant: 'destructive'
      })
    }
  }

  const fieldClasses = (invalid: boolean) =>
    cn(
      'w-full border bg-transparent px-2.5 py-2 text-[0.8125rem] tracking-[0.02em] text-tt-body',
      'placeholder:text-tt-dim focus:outline-none',
      invalid
        ? 'border-tt-field-red focus:border-tt-field-red'
        : 'border-tt-rule-strong focus:border-tt-field-yellow'
    )

  const labelClasses =
    'mb-1.5 block text-cell font-bold uppercase tracking-[0.12em] text-tt-data'

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <p className="text-[0.8125rem] leading-relaxed text-tt-body">
        {t('contact.form.card-description')}
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="first-name" className={labelClasses}>
            {t('contact.form.first-name')}
          </label>
          <input
            id="first-name"
            autoComplete="given-name"
            aria-invalid={errors.firstName ? 'true' : undefined}
            aria-describedby={errors.firstName ? 'first-name-error' : undefined}
            placeholder={t('contact.form.first-name-placeholder')}
            className={fieldClasses(Boolean(errors.firstName))}
            {...register('firstName')}
          />
          {errors.firstName && (
            <p id="first-name-error" className="mt-1 text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-tt-alert">
              {errors.firstName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="last-name" className={labelClasses}>
            {t('contact.form.last-name')}
          </label>
          <input
            id="last-name"
            autoComplete="family-name"
            aria-invalid={errors.lastName ? 'true' : undefined}
            aria-describedby={errors.lastName ? 'last-name-error' : undefined}
            placeholder={t('contact.form.last-name-placeholder')}
            className={fieldClasses(Boolean(errors.lastName))}
            {...register('lastName')}
          />
          {errors.lastName && (
            <p id="last-name-error" className="mt-1 text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-tt-alert">
              {errors.lastName.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="email" className={labelClasses}>
          {t('contact.form.email')}
        </label>
        <input
          id="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          aria-invalid={errors.email ? 'true' : undefined}
          aria-describedby={errors.email ? 'email-error' : undefined}
          placeholder={t('contact.form.email-placeholder')}
          className={fieldClasses(Boolean(errors.email))}
          {...register('email')}
        />
        {errors.email && (
          <p id="email-error" className="mt-1 text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-tt-alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className={labelClasses}>
          {t('contact.form.message')}
        </label>
        <textarea
          id="message"
          rows={6}
          aria-invalid={errors.message ? 'true' : undefined}
          aria-describedby={errors.message ? 'message-error' : undefined}
          placeholder={t('contact.form.message-placeholder')}
          className={cn(fieldClasses(Boolean(errors.message)), 'resize-y')}
          {...register('message')}
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-tt-alert">
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Honeypot — hidden from people, irresistible to bots. */}
      <div className="hidden" aria-hidden="true">
        <input
          id="honeypot"
          tabIndex={-1}
          autoComplete="off"
          {...register('honeypot')}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(
          'flex items-center justify-center gap-2 border border-tt-field-yellow px-4 py-2.5',
          'text-xs font-bold uppercase tracking-[0.14em] transition-colors',
          isSubmitting
            ? 'cursor-wait bg-tt-field-yellow/40 text-tt-body'
            : 'bg-tt-field-yellow text-tt-on-field hover:bg-transparent hover:text-tt-headline'
        )}
      >
        {isSubmitting ? (
          <span className="tt-cursor">{t('contact.form.sending')}</span>
        ) : (
          <>
            {t('contact.form.submit')}
            <span aria-hidden="true">&gt;</span>
          </>
        )}
      </button>
    </form>
  )
}
