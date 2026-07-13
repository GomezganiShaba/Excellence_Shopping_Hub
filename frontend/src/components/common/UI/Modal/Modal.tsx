import type { ReactNode } from 'react'
export function Modal({ children, open = false }: { children: ReactNode; open?: boolean }) { return open ? <div role="dialog">{children}</div> : null }
