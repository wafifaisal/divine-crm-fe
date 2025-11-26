import Link from 'next/link';

export default function Home() {
  const modules = [
    { name: 'Leads & Contacts', href: '/leads', icon: '👥', description: 'Manage your leads and customer contacts' },
    { name: 'Products', href: '/products', icon: '📦', description: 'Product catalog and inventory' },
    { name: 'Proposals', href: '/proposals', icon: '📄', description: 'Customer proposals and quotes' },
    { name: 'Messages', href: '/messages', icon: '💬', description: 'Information and messaging' },
    { name: 'Problems', href: '/problems', icon: '⚠️', description: 'Issue tracking and resolution' },
    { name: 'AI Pages', href: '/ai-pages', icon: '🤖', description: 'AI agent management' },
    { name: 'Settings', href: '/settings', icon: '⚙️', description: 'System configuration' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Welcome to Divine CRM</h1>
        <p className="text-gray-400 mt-2">Select a module to get started</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module) => (
          <Link
            key={module.href}
            href={module.href}
            className="block p-6 bg-gray-900 border border-gray-800 rounded-lg hover:border-primary-500 hover:bg-gray-800 transition-all duration-200"
          >
            <div className="text-4xl mb-3">{module.icon}</div>
            <h3 className="text-xl font-semibold text-white mb-2">{module.name}</h3>
            <p className="text-gray-400 text-sm">{module.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
