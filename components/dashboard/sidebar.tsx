'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'

interface NavItem {
  label: string
  href: string
  icon: React.ReactNode
}

export function Sidebar() {
  const pathname = usePathname()
  const { logout } = useAuth()
  const [isCollapsed, setIsCollapsed] = useState(false)

  const navItems: NavItem[] = [
    {
      label: 'Dashboard',
      href: '/dashboard',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
        </svg>
      ),
    },
    {
      label: 'EC2 Instances',
      href: '/dashboard/ec2-instances',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2 4a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V4zm3 2h6v8H5V6z" />
        </svg>
      ),
    },
    {
      label: 'Settings',
      href: '/dashboard/settings',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.371-.836-2.545.734-1.779 2.105.282.46.146 1.07-.294 1.51-.44.44-1.05.576-1.51.294C.566 6.357-1.08 7.531-.294 8.902c.836 1.371 2.941.936 2.105 1.779-.43.43-.576 1.05-.294 1.51.766 1.371 2.941.936 2.105 1.779-.44.44-1.05.576-1.51.294-1.371-.836-2.545.734-1.779 2.105.282.46.146 1.07-.294 1.51-.44.44-1.05.576-1.51.294C.566 13.643-1.08 14.817-.294 16.188c.836 1.371 2.941.936 2.105 1.779-.43.43-.576 1.05-.294 1.51.766 1.371 2.941.936 2.105 1.779.44-.44 1.05-.576 1.51-.294 1.371.836 2.545-.734 1.779-2.105-.282-.46-.146-1.07.294-1.51.44-.44 1.05-.576 1.51-.294 1.371.836 2.545-.734 1.779-2.105-.282-.46-.146-1.07.294-1.51.44-.44 1.05-.576 1.51-.294 1.371.836 2.545-.734 1.779-2.105-.282-.46-.146-1.07.294-1.51.44-.44 1.05-.576 1.51-.294 1.371.836 2.545-.734 1.779-2.105.282.46.146 1.07-.294 1.51-.44.44-1.05.576-1.51.294zm-4.07-1.71a.5.5 0 01.706.707L6.707 10l4.95 4.95a.5.5 0 11-.707.707L6 10.707.757 15.95a.5.5 0 11-.707-.707L5.293 10 .343 5.05a.5.5 0 01.707-.707L6 9.293z" clipRule="evenodd" />
        </svg>
      ),
    },
  ]

  const isActive = (href: string) => pathname === href

  return (
    <aside
      className={`${
        isCollapsed ? 'w-20' : 'w-64'
      } bg-sidebar border-r border-sidebar-border transition-all duration-300 flex flex-col min-h-screen`}
    >
      {/* Logo Area */}
      <div className={`${isCollapsed ? 'px-4' : 'px-6'} py-6 border-b border-sidebar-border`}>
        <div className={`flex items-center justify-between ${isCollapsed ? 'justify-center' : ''}`}>
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-sm">
                CL
              </div>
              <span className="font-semibold text-sidebar-foreground">Cloudlens</span>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 rounded hover:bg-sidebar-accent transition"
            title="Toggle sidebar"
          >
            <svg className="w-5 h-5 text-sidebar-foreground" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition ${
              isActive(item.href)
                ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                : 'text-sidebar-foreground hover:bg-sidebar-accent'
            }`}
            title={isCollapsed ? item.label : undefined}
          >
            {item.icon}
            {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className={`${isCollapsed ? 'px-4' : 'px-6'} py-4 border-t border-sidebar-border`}>
        <button
          onClick={logout}
          className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition ${
            isCollapsed ? 'justify-center' : ''
          }`}
          title={isCollapsed ? 'Logout' : undefined}
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
          </svg>
          {!isCollapsed && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </aside>
  )
}
