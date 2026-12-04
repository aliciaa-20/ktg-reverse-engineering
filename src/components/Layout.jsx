import { Outlet } from 'react-router-dom'

// Shared shell: navbar + footer go here once the spec describes them.
export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
