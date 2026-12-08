export type NavLink = {
  id: string
  label: string
}

export const site = {
  skipLink: 'Spring til indhold',
}

export const nav = {
  homeLabel: 'Rodney Muyanga, tilbage til toppen',
  ariaLabel: 'Hovedmenu',
  links: [
    { id: 'om', label: 'Om mig' },
    { id: 'case', label: 'Projekt' },
    { id: 'ansvar', label: 'Ansvar' },
    { id: 'kompetencer', label: 'Kompetencer' },
    { id: 'overvaagning', label: 'Overvågning' },
  ] satisfies NavLink[],
  contact: { id: 'kontakt', label: 'Kontakt' } satisfies NavLink,
  openMenu: 'Åbn menu',
  closeMenu: 'Luk menu',
}