'use client'
import { useAuth } from '@/contexts/AuthContext'

export function DashboardLoadingGuard({ children }: { children: React.ReactNode }) {
  const { loading } = useAuth()

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="flex flex-col gap-3 w-full max-w-md px-6">
          <div className="skeleton h-8 w-48 rounded-md" />
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-3/4 rounded" />
          <div className="skeleton h-32 w-full rounded-md mt-4" />
        </div>
      </div>
    )
  }

  return <>{children}</>
}
