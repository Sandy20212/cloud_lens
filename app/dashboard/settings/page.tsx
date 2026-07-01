'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/dashboard/sidebar'
import { Header } from '@/components/dashboard/header'
import { Button } from '@/components/ui/button'

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    awsAccessKey: '••••••••••••',
    awsSecretKey: '••••••••••••',
    emailNotifications: true,
    weeklyReports: true,
    costAlerts: true,
    alertThreshold: 1000,
  })

  const [hasChanges, setHasChanges] = useState(false)

  const handleChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }))
    setHasChanges(true)
  }

  const handleSave = () => {
    localStorage.setItem('cloudlens_settings', JSON.stringify(settings))
    setHasChanges(false)
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto">
          <div className="p-8 max-w-4xl">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground">Settings</h1>
              <p className="text-muted-foreground mt-2">Manage your Cloudlens configuration and preferences</p>
            </div>

            <div className="space-y-8">
              {/* AWS Credentials */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">AWS Credentials</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Access Key ID</label>
                    <input
                      type="password"
                      value={settings.awsAccessKey}
                      onChange={(e) => handleChange('awsAccessKey', e.target.value)}
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Secret Access Key</label>
                    <input
                      type="password"
                      value={settings.awsSecretKey}
                      onChange={(e) => handleChange('awsSecretKey', e.target.value)}
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>

              {/* Notifications */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Notifications</h2>
                <div className="space-y-4">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.emailNotifications}
                      onChange={(e) => handleChange('emailNotifications', e.target.checked)}
                      className="w-5 h-5 rounded border-border text-primary"
                    />
                    <span className="text-sm font-medium text-foreground">Email Notifications</span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.weeklyReports}
                      onChange={(e) => handleChange('weeklyReports', e.target.checked)}
                      className="w-5 h-5 rounded border-border text-primary"
                    />
                    <span className="text-sm font-medium text-foreground">Weekly Reports</span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.costAlerts}
                      onChange={(e) => handleChange('costAlerts', e.target.checked)}
                      className="w-5 h-5 rounded border-border text-primary"
                    />
                    <span className="text-sm font-medium text-foreground">Cost Alerts</span>
                  </label>
                </div>
              </div>

              {/* Alert Threshold */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Alert Settings</h2>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Cost Alert Threshold (₹)</label>
                  <input
                    type="number"
                    value={settings.alertThreshold}
                    onChange={(e) => handleChange('alertThreshold', parseInt(e.target.value))}
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <p className="text-xs text-muted-foreground mt-2">Receive alerts when estimated costs exceed this amount</p>
                </div>
              </div>

              {/* Save Button */}
              <div className="flex justify-end gap-3 pt-6 border-t border-border">
                <Button className="px-6 py-2 rounded-lg border border-border text-foreground hover:bg-muted transition">
                  Cancel
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={!hasChanges}
                  className={`px-6 py-2 rounded-lg font-medium transition ${
                    hasChanges
                      ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                      : 'bg-muted text-muted-foreground cursor-not-allowed'
                  }`}
                >
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
