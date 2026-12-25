import type { ReactNode } from 'react'
import { ProtectedWorkspaceLayout } from './ProtectedWorkspaceLayout'

export default function WorkspaceRouteLayout({ children }: { children: ReactNode }) {
  return <ProtectedWorkspaceLayout>{children}</ProtectedWorkspaceLayout>
}
