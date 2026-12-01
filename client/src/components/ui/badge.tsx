import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  // Default nowrap for short lifecycle/control badges. Long freshness copy
  // overrides with whitespace-normal so words are never clipped or ellipsized.
  'inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap',
  {
    variants: {
      tone: {
        neutral:
          'border-transparent bg-[var(--color-sunken)] text-[var(--color-ink)]',
        info: 'border-transparent bg-[var(--color-sunken)] text-[var(--color-steel)]',
        warn: 'border-transparent bg-[var(--color-attention-wash)] text-[var(--color-attention)]',
        danger: 'border-transparent bg-[var(--color-attention-wash)]/70 text-[var(--color-destructive)]',
        quiet: 'border-transparent bg-transparent text-[var(--color-muted-foreground)]',
      },
    },
    defaultVariants: { tone: 'neutral' },
  },
)

export function Badge({
  className,
  tone,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />
}
