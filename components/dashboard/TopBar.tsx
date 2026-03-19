import { Bell } from 'lucide-react'

export default function TopBar() {
  return (
    <header className="h-14 shrink-0 flex items-center justify-between px-6 border-b border-border-subtle bg-void/80 backdrop-blur-xl">
      <span className="text-sm font-medium text-text-primary">Dashboard</span>
      <button
        aria-label="Notifications"
        className="flex items-center justify-center text-text-tertiary hover:text-text-secondary transition-colors duration-150"
      >
        <Bell className="w-[18px] h-[18px]" />
      </button>
    </header>
  )
}
