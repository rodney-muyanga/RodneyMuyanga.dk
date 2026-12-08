type SectionLabelProps = {
  number: string
  label: string
  tone?: 'light' | 'dark'
}

const tones = {
  light: { text: 'text-muted', number: 'text-brick-dark', line: 'bg-line' },
  dark: { text: 'text-muted-dark', number: 'text-brick-light', line: 'bg-paper/20' },
}

function SectionLabel({ number, label, tone = 'light' }: SectionLabelProps) {
  const colors = tones[tone]

  return (
    <p
      className={`flex items-center gap-4 text-xs font-bold uppercase tracking-[0.22em] ${colors.text}`}
    >
      <span className={colors.number}>{number}</span>
      <span>{label}</span>
      <span aria-hidden="true" className={`h-px w-13 ${colors.line}`} />
    </p>
  )
}

export default SectionLabel