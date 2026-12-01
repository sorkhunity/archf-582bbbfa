import React from 'react';
import { Home, Sparkles, Sliders, Layers, CreditCard, Menu, X } from 'lucide-react';
import userImage1 from '../assets/user-image-4d1a94da158444c495870dc09fb76d8d-1';

interface NavbarProps {
  currentTab: string;
  onNavigate: (tab: string) => void;
  activePersona: string;
  onSelectPersona: (persona: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, onNavigate, activePersona, onSelectPersona }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'landing', label: 'صفحه اصلی', icon: Home },
    { id: 'family', label: 'پروفایل خانواده (Pulse)', icon: Sliders },
    { id: 'onboarding', label: 'ورودی پروژه', icon: Sparkles },
    { id: 'dashboard', label: 'داشبورد مقایسه و رندر', icon: Layers },
    { id: 'pricing', label: 'تعرفه‌ها', icon: CreditCard },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F4EDE2]/90 backdrop-blur-md border-b border-[#D4A373]/30 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo & Brand */}
        <div 
          role="button" 
          tabIndex={0} 
          onClick={() => onNavigate?.('landing')} 
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onNavigate?.('landing'); } }}
          aria-label="رفتن به صفحه اصلی آرک‌فلو"
          className="flex items-center gap-3 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D4A373] rounded-xl p-1"
        >
          <div className="w-11 h-11 rounded-xl bg-[#2C3E35] flex items-center justify-center text-[#F4EDE2] shadow-md overflow-hidden p-1">
            <img src={userImage1} alt="لوگوی آرک‌فلو" className="w-full h-full object-contain" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight text-[#2C3E35]">آرک‌فلو</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#D4A373]/20 text-[#2C3E35] font-medium border border-[#D4A373]/40">هوش مصنوعی معماری</span>
            </div>
            <p className="text-xs text-[#2C3E35]/70 hidden sm:block">ساده‌سازی طراحی داخلی و بازسازی منزل</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-[#2C3E35]/5 p-1.5 rounded-2xl border border-[#2C3E35]/10">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate?.(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#2C3E35] text-[#F4EDE2] shadow-sm'
                    : 'text-[#2C3E35] hover:bg-[#2C3E35]/10'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#D4A373]' : 'text-[#2C3E35]/70'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="text-start">
            <span className="block text-[10px] text-[#2C3E35]/65">کاربر فعلی</span>
            <span className="text-xs font-bold text-[#2C3E35]">
              {activePersona === 'family' ? 'خانواده احمدی (۴ نفره)' : activePersona === 'architect' ? 'مهندس سارا آرکی‌تکت' : 'مدیر پروژه'}
            </span>
          </div>
          <button
            onClick={() => onNavigate?.('dashboard')}
            className="px-4 py-2.5 rounded-xl bg-[#D4A373] text-[#2C3E35] font-bold text-sm shadow-md hover:bg-[#D4A373]/90 transition-all transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#2C3E35]"
          >
            شروع رندر هوشمند
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-[#2C3E35]/10 text-[#2C3E35] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
            aria-label="منوی ناوبری"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F4EDE2] border-b border-[#D4A373]/30 px-4 pt-2 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="py-2 border-b border-[#2C3E35]/10 mb-2 flex items-center justify-between text-xs text-[#2C3E35]/80">
            <span>پروفایل فعال:</span>
            <span className="font-bold text-[#2C3E35]">
              {activePersona === 'family' ? 'خانواده احمدی' : 'معمار پروژه'}
            </span>
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate?.(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#2C3E35] text-[#F4EDE2]'
                    : 'text-[#2C3E35] hover:bg-[#2C3E35]/10'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#D4A373]' : 'text-[#2C3E35]/70'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-2">
            <button
              onClick={() => {
                onNavigate?.('dashboard');
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 rounded-xl bg-[#D4A373] text-[#2C3E35] font-bold text-center shadow-md"
            >
              شروع رندر هوشمند
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
