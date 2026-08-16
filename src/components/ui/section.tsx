import { cn } from '@/lib/utils'
import type React from 'react'

export type SectionProps = React.HTMLAttributes<HTMLDivElement>

/**
 * A transmitted page.
 *
 * The shell already supplies the outer measure, so this is only the vertical
 * rhythm between a page's regions — one spacing scale for the whole service.
 */
export function Section({ className, ...props }: SectionProps) {
  return (
    <section
      id={props.id}
      className={cn('flex w-full flex-col gap-4 scroll-mt-32 sm:gap-5', className)}
      {...props}
    />
  )
}
