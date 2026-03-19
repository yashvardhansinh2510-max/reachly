import Sidebar from '@/components/dashboard/Sidebar'
import TopBar from '@/components/dashboard/TopBar'
import { AuthProvider } from '@/contexts/AuthContext'
import { DashboardLoadingGuard } from '@/components/dashboard/DashboardLoadingGuard'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <div className="flex h-screen bg-void overflow-hidden">
        <Sidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <TopBar />
          <main className="flex-1 overflow-y-auto p-6">
            <DashboardLoadingGuard>
              {children}
            </DashboardLoadingGuard>
          </main>
        </div>
      </div>
    </AuthProvider>
  )
}
