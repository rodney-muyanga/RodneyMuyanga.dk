import type { ReactNode } from 'react'

type ArrowLinkProps = {
  href: string
  children: ReactNode
  className?: string
}

function ArrowLink({ href, children, className = '' }: ArrowLinkProps) {
  return (
    <a
      href={href}
      className={`group inline-flex min-h-12 items-center justify-between gap-6 border-b border-current py-2 text-xs font-bold uppercase tracking-[0.16em] motion-safe:transition-[gap] motion-safe:duration-300 hover:gap-9 ${className}`}
    >
      {children}
      <span
        aria-hidden="true"
        className="text-xl font-light leading-none motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
      >
        ↗
      </span>
    </a>
  )
}

export default ArrowLink