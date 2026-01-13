import React from 'react';
import { LayoutDashboard, FileText, Settings, LogOut, Bell, User, Globe, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const isActive = (path: string) => location.pathname === path;

  const NavItem = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => (
    <Link
      to={to}
      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
        isActive(to)
          ? 'bg-blue-600 text-white shadow-md'
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </Link>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0`}>
        <div className="h-full flex flex-col">
          <div className="p-6 flex items-center space-x-3 border-b border-slate-700">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold text-xl">F</div>
            <span className="text-xl font-bold tracking-tight">El Fatora</span>
          </div>

          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-4 mt-4">Menu Principal</div>
            <NavItem to="/" icon={LayoutDashboard} label="Tableau de bord" />
            <NavItem to="/invoices" icon={FileText} label="Mes Factures" />
            
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-4 mt-8">Administration</div>
            <NavItem to="/settings" icon={Settings} label="Paramètres" />
          </nav>

          <div className="p-4 border-t border-slate-700">
             <button className="flex items-center space-x-3 px-4 py-2 w-full text-slate-400 hover:text-white transition-colors">
              <LogOut size={20} />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
          <div className="px-6 py-4 flex justify-between items-center">
             <button 
              className="md:hidden text-slate-500"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu size={24} />
            </button>

            <h1 className="text-xl font-semibold text-slate-800 hidden md:block">
              {location.pathname === '/' ? 'Vue d\'ensemble' : 
               location.pathname === '/invoices' ? 'Gestion des Factures' : 'Application'}
            </h1>

            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 text-slate-600 cursor-pointer hover:text-blue-600">
                <Globe size={18} />
                <span className="text-sm font-medium">FR</span>
              </div>
              <button className="relative text-slate-600 hover:text-blue-600">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              <div className="flex items-center space-x-3 pl-6 border-l border-slate-200">
                <div className="flex flex-col text-right hidden sm:block">
                  <span className="text-sm font-semibold text-slate-800">Amine Ben Salah</span>
                  <span className="text-xs text-slate-500">Comptable Senior</span>
                </div>
                <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-500 border border-slate-300">
                  <User size={20} />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </main>
      </div>
      
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default Layout;