'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    cpuThreshold: 10,
    networkThreshold: 100,
    scanDuration: 24,
    enableProduction: true,
    enableNonProduction: true,
  })

  const handleSettingChange = (key: string, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const handleSave = () => {
    localStorage.setItem('cloudlens_settings', JSON.stringify(settings))
    alert('Settings saved successfully')
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Configure your Cloudlens preferences</p>
      </div>

      <div className="grid gap-6 max-w-2xl">
        {/* AWS Connection */}
        <div className="bg-card border border-border rounded-xl p-6 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold text-foreground">AWS Connection</h3>
              <p className="text-sm text-muted-foreground mt-1">Manage your AWS account integration</p>
            </div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
            <div>
              <p className="text-xs text-muted-foreground">Account ID</p>
              <p className="text-sm font-medium text-foreground mt-1">123456789012</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Region</p>
              <p className="text-sm font-medium text-foreground mt-1">us-east-1</p>
            </div>
          </div>

          <Button className="w-full border border-border hover:bg-muted text-foreground font-medium py-2 rounded-lg transition">
            Reconfigure AWS
          </Button>
        </div>

        {/* Classification Settings */}
        <div className="bg-card border border-border rounded-xl p-6 space-y-4">
          <h3 className="font-semibold text-foreground">Environment Classification</h3>

          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.enableProduction}
                onChange={(e) => handleSettingChange('enableProduction', e.target.checked)}
                className="w-4 h-4 rounded border-border accent-primary"
              />
              <span className="text-sm text-foreground">Include Production instances</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.enableNonProduction}
                onChange={(e) => handleSettingChange('enableNonProduction', e.target.checked)}
                className="w-4 h-4 rounded border-border accent-primary"
              />
              <span className="text-sm text-foreground">Include Non-Production instances</span>
            </label>
          </div>
        </div>

        {/* Optimization Thresholds */}
        <div className="bg-card border border-border rounded-xl p-6 space-y-6">
          <h3 className="font-semibold text-foreground">Optimization Thresholds</h3>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">CPU Usage Threshold (%)</label>
            <input
              type="number"
              value={settings.cpuThreshold}
              onChange={(e) => handleSettingChange('cpuThreshold', parseInt(e.target.value))}
              className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <p className="text-xs text-muted-foreground mt-2">Instances below this will be marked for review</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Network Usage Threshold (GB)</label>
            <input
              type="number"
              value={settings.networkThreshold}
              onChange={(e) => handleSettingChange('networkThreshold', parseInt(e.target.value))}
              className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <p className="text-xs text-muted-foreground mt-2">Threshold for low network activity detection</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Scan Duration (hours)</label>
            <input
              type="number"
              value={settings.scanDuration}
              onChange={(e) => handleSettingChange('scanDuration', parseInt(e.target.value))}
              className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <p className="text-xs text-muted-foreground mt-2">How often to scan instances for optimization</p>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-card border border-border rounded-xl p-6 space-y-4">
          <h3 className="font-semibold text-foreground">Notifications</h3>

          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-border accent-primary" />
              <span className="text-sm text-foreground">Email alerts for potential savings</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-border accent-primary" />
              <span className="text-sm text-foreground">Weekly cost summary report</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-border accent-primary" />
              <span className="text-sm text-foreground">Idle instance notifications</span>
            </label>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            onClick={handleSave}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2 rounded-lg transition"
          >
            Save Settings
          </Button>
          <Button className="flex-1 border border-border hover:bg-muted text-foreground font-medium py-2 rounded-lg transition">
            Reset to Defaults
          </Button>
        </div>
      </div>
    </div>
  )
}
