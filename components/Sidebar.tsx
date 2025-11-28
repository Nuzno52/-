import React from 'react';
import { Page } from '../types';
import { Terminal, User, FolderKanban, MessageSquare, X } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activePage: Page;
  setPage: (page: Page) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, activePage, setPage }) => {
  const menuItems = [
    { id: Page.ABOUT, label: 'Обо мне', icon: User },
    { id: Page.PROJECTS, label: 'Проекты', icon: FolderKanban },
    { id: Page.CONSOLE, label: 'Терминал', icon: Terminal },
    { id: Page.FEEDBACK, label: 'Связь', icon: MessageSquare },
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar Panel */}
      <div className={`fixed top-0 left-0 h-full w-64 bg-terminal-dark border-r border-teal-900/50 z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-4 flex justify-between items-center border-b border-teal-900/30">
          <h2 className="text-xl font-display text-teal-400 tracking-wider">МЕНЮ_СИСТЕМЫ</h2>
          <button onClick={onClose} className="text-teal-600 hover:text-red-500 md:hidden">
            <X size={24} />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setPage(item.id);
                  // On mobile, close menu after selection
                  if (window.innerWidth < 768) {
                    onClose();
                  }
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-200 font-mono text-sm uppercase tracking-widest border border-transparent
                  ${isActive 
                    ? 'bg-teal-500/10 text-teal-300 border-teal-500/30 shadow-[0_0_10px_rgba(45,212,191,0.1)]' 
                    : 'text-gray-500 hover:text-teal-400 hover:bg-teal-900/10'
                  }`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full p-4 text-xs text-teal-900 font-mono text-center border-t border-teal-900/30">
           VST_OS v2.5.0
        </div>
      </div>
    </>
  );
};

export default Sidebar;