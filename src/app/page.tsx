'use client';

import Link from 'next/link';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';

export default function Home() {
  const modules = [
    { name: 'Leads & Contacts', href: '/leads', icon: '👥', description: 'Manage your leads and customer contacts', color: 'from-blue-500 to-cyan-500' },
    { name: 'Products', href: '/products', icon: '📦', description: 'Product catalog and inventory', color: 'from-green-500 to-emerald-500' },
    { name: 'Proposals', href: '/proposals', icon: '📄', description: 'Customer proposals and quotes', color: 'from-purple-500 to-pink-500' },
    { name: 'Messages', href: '/messages', icon: '💬', description: 'Information and messaging', color: 'from-yellow-500 to-orange-500' },
    { name: 'Problems', href: '/problems', icon: '⚠️', description: 'Issue tracking and resolution', color: 'from-red-500 to-rose-500' },
    { name: 'AI Pages', href: '/ai-pages', icon: '🤖', description: 'AI agent management', color: 'from-indigo-500 to-blue-500' },
    { name: 'Settings', href: '/settings', icon: '⚙️', description: 'System configuration', color: 'from-gray-500 to-slate-500' },
  ];

  const metrics = [
    {
      label: 'Total Leads',
      value: '1,234',
      change: '+12.5%',
      trend: 'up' as const,
      icon: '👥',
      color: 'text-blue-400',
    },
    {
      label: 'Active Proposals',
      value: '87',
      change: '+8.2%',
      trend: 'up' as const,
      icon: '📄',
      color: 'text-purple-400',
    },
    {
      label: 'Open Problems',
      value: '23',
      change: '-15.3%',
      trend: 'down' as const,
      icon: '⚠️',
      color: 'text-red-400',
    },
    {
      label: 'Products in Stock',
      value: '456',
      change: '+5.1%',
      trend: 'up' as const,
      icon: '📦',
      color: 'text-green-400',
    },
  ];

  const recentActivity = [
    { action: 'New lead added', user: 'John Doe', time: '5 minutes ago', icon: '➕', color: 'text-green-400' },
    { action: 'Proposal approved', user: 'Jane Smith', time: '15 minutes ago', icon: '✅', color: 'text-blue-400' },
    { action: 'Problem resolved', user: 'Mike Johnson', time: '1 hour ago', icon: '🔧', color: 'text-yellow-400' },
    { action: 'Product updated', user: 'Sarah Wilson', time: '2 hours ago', icon: '📝', color: 'text-purple-400' },
  ];

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Welcome to Divine CRM</h1>
          <p className="text-gray-400">Here's what's happening with your business today</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm text-gray-400">Last updated</p>
            <p className="text-sm font-semibold text-white">{new Date().toLocaleTimeString()}</p>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <Card key={index} className="hover:border-primary-500 transition-all duration-200 group">
            <CardBody className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-400 mb-1">{metric.label}</p>
                  <p className="text-3xl font-bold text-white mb-2">{metric.value}</p>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-sm font-semibold ${
                        metric.trend === 'up' ? 'text-green-400' : 'text-red-400'
                      }`}
                    >
                      {metric.change}
                    </span>
                    <span className="text-xs text-gray-500">vs last month</span>
                  </div>
                </div>
                <div className={`text-4xl ${metric.color} group-hover:scale-110 transition-transform`}>
                  {metric.icon}
                </div>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Access Modules */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-white mb-4">Quick Access</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {modules.map((module) => (
              <Link
                key={module.href}
                href={module.href}
                className="group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                     style={{ backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }}></div>
                <Card className="h-full hover:border-primary-500 transition-all duration-200">
                  <CardBody className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`text-4xl group-hover:scale-110 transition-transform bg-gradient-to-br ${module.color} bg-clip-text text-transparent`}>
                        {module.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-primary-400 transition-colors">
                          {module.name}
                        </h3>
                        <p className="text-sm text-gray-400">{module.description}</p>
                      </div>
                      <svg
                        className="w-5 h-5 text-gray-600 group-hover:text-primary-500 group-hover:translate-x-1 transition-all flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Recent Activity</h2>
          <Card>
            <CardBody className="p-0">
              <div className="divide-y divide-gray-800">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="p-4 hover:bg-gray-800 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className={`text-2xl ${activity.color}`}>{activity.icon}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white mb-1">{activity.action}</p>
                        <p className="text-xs text-gray-400">by {activity.user}</p>
                        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          {/* Quick Stats */}
          <Card className="mt-4">
            <CardHeader>
              <h3 className="text-lg font-semibold text-white">System Status</h3>
            </CardHeader>
            <CardBody>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">API Status</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                    <span className="text-sm font-medium text-green-400">Operational</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Database</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                    <span className="text-sm font-medium text-green-400">Connected</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Last Backup</span>
                  <span className="text-sm font-medium text-white">2 hours ago</span>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
