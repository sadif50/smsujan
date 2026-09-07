'use client'

import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { useToast } from '@/components/ui/use-toast'
import { getFormSchema, type FormValues } from '@/lib/validation'
import { cn } from '@/lib/utils'

/**
 * The contact form.
 *
 * Fields sit on the raised surface and take the signal colour on focus.
 * Errors name the problem in the destructive hue, which is spent on nothing
 * else. The submit path, the Resend endpoint and the honeypot are unchanged.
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
      'w-full rounded-md border bg-sg-surface-2 px-3.5 py-2.5 text-[0.9375rem] text-sg-ink',
      'transition-colors placeholder:text-sg-muted focus:outline-none',
      invalid
        ? 'border-destructive focus:border-destructive'
        : 'border-sg-line-strong focus:border-sg-signal'
    )

  const labelClasses =
    'mb-2 block text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-sg-muted font-mono'

  const errorClasses = 'mt-1.5 text-xs text-destructive'

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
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
            <p id="first-name-error" className={errorClasses}>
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
            <p id="last-name-error" className={errorClasses}>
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
          <p id="email-error" className={errorClasses}>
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
          <p id="message-error" className={errorClasses}>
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
        className={cn('btn btn-signal w-full sm:w-fit', isSubmitting && 'cursor-wait')}
      >
        {isSubmitting ? t('contact.form.sending') : t('contact.form.submit')}
      </button>
    </form>
  )
}
