import React from 'react'
import { cn } from '@/lib/utils'

interface MarkdownParagraphProps {
  children: React.ReactNode
  className?: string
}

export function MarkdownParagraph({ children, className, ...props }: MarkdownParagraphProps & Omit<React.HTMLAttributes<HTMLParagraphElement>, 'color'>) {
  // A markdown image renders as a <figure>, which can't sit inside a <p>.
  const hasImage = React.Children.toArray(children).some(
    child => React.isValidElement<{ src?: unknown }>(child) && child.props.src !== undefined,
  )
  const Tag = hasImage ? 'div' : 'p'

  return (
    <Tag
      className={cn('mb-5 leading-relaxed', className)}
      style={{ color: 'var(--color-reading-ink)' }}
      {...props}
    >
      {children}
    </Tag>
  )
}
