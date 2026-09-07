import { cn } from '@/lib/utils'
import type React from 'react'

export type SectionProps = React.HTMLAttributes<HTMLDivElement>

/**
 * One page's vertical rhythm. The shell supplies the measure; this is only
 * the spacing between a page's regions, kept to a single scale site-wide.
 */
export function Section({ className, ...props }: SectionProps) {
  return (
    <section
      id={props.id}
      className={cn(
        'flex w-full flex-col gap-16 scroll-mt-28 sm:gap-20',
        className
      )}
      {...props}
    />
  )
}
