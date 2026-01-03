
import React from 'react';
import { ShoppingCart, Menu, X, Skull } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onNavigate: (view: 'home' | 'catalog' | 'lab') => void;
  currentView: string;
  logoUrl: string;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick, onNavigate, currentView, logoUrl }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const NavLink = ({ to, label }: { to: 'home' | 'catalog' | 'lab', label: string }) => (
    <button
      onClick={() => {
        onNavigate(to);
        setIsOpen(false);
      }}
      className={`px-4 py-2 transition-colors font-black uppercase tracking-widest text-[10px] ${
        currentView === to ? 'text-[#39FF14] border-b-2 border-[#39FF14]' : 'text-zinc-500 hover:text-white'
      }`}
    >
      {label}
    </button>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-[#39FF14]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <div className="relative w-14 h-14 overflow-hidden rounded-xl border border-[#39FF14]/20 group-hover:border-[#39FF14] transition-all bg-black/40 flex items-center justify-center">
               <img 
                 src={logoUrl} 
                 alt="Logo" 
                 className="w-full h-full object-contain group-hover:scale-110 transition-transform"
                 onError={(e) => {
                   (e.target as HTMLImageElement).src = './logo.png';
                 }}
               />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter uppercase leading-none italic hidden sm:block">
                PEPTIDES
              </span>
              <span className="text-xs font-bold text-[#39FF14] tracking-[0.2em] leading-none hidden sm:block">
                UNDERGROUND
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-2">
            <NavLink to="home" label="Inception" />
            <NavLink to="catalog" label="Library" />
            <NavLink to="lab" label="AI Lab" />
            <div className="h-6 w-px bg-zinc-800 mx-4"></div>
            <button 
              onClick={onCartClick}
              className="relative p-2 text-zinc-400 hover:text-[#39FF14] transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#39FF14] text-black text-[9px] font-black px-1.5 py-0.5 rounded-sm">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button onClick={onCartClick} className="relative p-2 text-zinc-400">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#39FF14] text-black text-[10px] font-black px-1.5 py-0.5 rounded-sm">
                  {cartCount}
                </span>
              )}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-zinc-400">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass border-t border-[#39FF14]/10 py-6 px-4 flex flex-col space-y-4">
          <NavLink to="home" label="Inception" />
          <NavLink to="catalog" label="Library" />
          <NavLink to="lab" label="AI Lab" />
        </div>
      )}
    </nav>
  );
};

export default Navbar;
