import { useState } from 'react'
import DashboardHeader from './DashboardHeader'
import Sidebar from './Sidebar'
import '../pages/Dashboard.css'

/**
 * Shared responsive shell combining the collapsible Sidebar and DashboardHeader.
 */
function DashboardShell({ pageTitle, children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="dashboard-layout">
      <div className="dashboard-glow dashboard-glow--purple" aria-hidden="true" />
      <div className="dashboard-glow dashboard-glow--blue" aria-hidden="true" />

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="dashboard-main-wrapper">
        <DashboardHeader
          pageTitle={pageTitle}
          onMenuToggle={() => setIsSidebarOpen((prev) => !prev)}
        />

        <main className="dashboard-content">{children}</main>
      </div>
    </div>
  )
}

export default DashboardShell
