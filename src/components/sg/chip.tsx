import { cn } from '@/lib/utils'

/** One tag. A label, nothing else — no vendor colours, no logos. */
export function Chip({
  children,
  signal,
  className
}: {
  children: React.ReactNode
  signal?: boolean
  className?: string
}) {
  return (
    <span className={cn('chip', signal && 'chip-signal', className)}>
      {children}
    </span>
  )
}

export function ChipList({
  items,
  className,
  limit
}: {
  items: string[]
  className?: string
  limit?: number
}) {
  const shown = limit ? items.slice(0, limit) : items
  const rest = limit ? items.length - shown.length : 0

  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)}>
      {shown.map((item) => (
        <li key={item}>
          <Chip>{item}</Chip>
        </li>
      ))}
      {rest > 0 && (
        <li>
          <Chip>+{rest}</Chip>
        </li>
      )}
    </ul>
  )
}
