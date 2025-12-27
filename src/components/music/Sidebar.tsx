import React from 'react';

export default function Sidebar() {
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';

  const links = [
    { name: 'Home', href: '/music' },
    { name: 'Charts', href: '/music/charts' },
    { name: 'Listening History', href: '/music/history' },
  ];

  const isActive = (href: string) => {
     if (href === '/music' && currentPath === '/music') return true;
     if (href !== '/music' && currentPath.startsWith(href)) return true;
     return false;
  };

  return (
    <div className="w-64 bg-zinc-900 h-full flex flex-col border-r border-zinc-800 text-white">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
          Gemini Music
        </h1>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
              isActive(link.href)
                ? 'bg-zinc-800 text-white'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
            }`}
          >
            <span className="font-medium">{link.name}</span>
          </a>
        ))}
      </nav>

      <div className="p-4 border-t border-zinc-800">
        <div className="bg-zinc-800/50 rounded-xl p-4">
          <p className="text-xs text-zinc-400">Premium Account</p>
          <p className="text-sm font-semibold mt-1">User Name</p>
        </div>
      </div>
    </div>
  );
}
