export function IconHome({ active }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.7}>
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" strokeLinejoin="round" />
    </svg>
  )
}

export function IconBook({ active }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.7}>
      <path d="M4 5.5A2 2 0 0 1 6 3.5h6v17H6a2 2 0 0 0-2 2z" strokeLinejoin="round" />
      <path d="M20 5.5a2 2 0 0 0-2-2h-6v17h6a2 2 0 0 1 2 2z" strokeLinejoin="round" />
    </svg>
  )
}

export function IconGift({ active }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.7}>
      <rect x="3.5" y="8.5" width="17" height="12" rx="2" />
      <path d="M3.5 12.5h17M12 8.5V20" />
      <path d="M12 8.5c-1.8 0-4-.9-4-2.6C8 4.4 9.2 3.5 10.4 3.5c1.5 0 1.6 2.2 1.6 5m0 0c1.8 0 4-.9 4-2.6 0-1.5-1.2-2.4-2.4-2.4-1.5 0-1.6 2.2-1.6 5" />
    </svg>
  )
}

export function IconUser({ active }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.7}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20.5c1.6-3.6 4.4-5.5 8-5.5s6.4 1.9 8 5.5" strokeLinecap="round" />
    </svg>
  )
}

export function IconScan() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" strokeLinecap="round" />
      <path d="M4 12h16" strokeLinecap="round" />
    </svg>
  )
}

export function IconLeaf() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M20 4c0 9-5 13-10 13a5 5 0 0 1 0-10c3 0 5-1 10-3z" strokeLinejoin="round" />
      <path d="M4 20c2-6 6-9 11-11" strokeLinecap="round" />
    </svg>
  )
}

export function IconChevron() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
