import type { ReactNode } from 'react'
import { Footer } from './Footer'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
export function DashboardLayout({ children }: { children: ReactNode }) { return <><Header /><Sidebar /><main>{children}</main><Footer /></> }
