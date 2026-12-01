import React from 'react';
import { Home, Sparkles, Sliders, Layers, CreditCard, Menu, X } from 'lucide-react';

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
          <div className="w-11 h-11 rounded-xl bg-[#2C3E35] flex items-center justify-center text-[#F4EDE2] shadow-md">
            <Sparkles className="w-6 h-6 text-[#D4A373]" />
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
        <nav className="hidden lg:flex items-center gap-1 bg-[#2C3E35]/5 p-1.5 rounded-2xl border border-[#2C3E35]/10">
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

        {/* Persona Switcher & CTA */}
        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center bg-white/80 border border-[#D4A373]/30 rounded-xl p-1 shadow-sm">
            <span className="text-xs ps-2 text-[#2C3E35]/70 font-medium">پرسونا:</span>
            <select
              value={activePersona}
              onChange={(e) => onSelectPersona?.(e.target.value)}
              aria-label="انتخاب پرسونا"
              className="bg-transparent text-xs font-semibold text-[#2C3E35] focus:outline-none cursor-pointer py-1 px-1"
            >
              <option value="sara">👩‍🦰 سارا (صاحب‌خانه)</option>
              <option value="arash">👨‍🎨 آرش (طراح مستقل)</option>
              <option value="kamran">👷‍♂️ کامران (سازنده مسکن)</option>
            </select>
          </div>

          <button
            onClick={() => onNavigate?.('dashboard')}
            className="bg-[#D4A373] hover:bg-[#c29163] text-[#2C3E35] font-bold px-5 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-2 text-sm"
          >
            <span>شروع رندر ۱۲ دقیقه‌ای</span>
            <Sparkles className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="منوی ناوبری موبایل"
            className="p-2 rounded-xl bg-[#2C3E35]/10 text-[#2C3E35] hover:bg-[#2C3E35]/25"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-20 start-0 end-0 bg-[#F4EDE2] border-b border-[#D4A373]/40 shadow-xl p-5 space-y-3 z-50 animate-fadeIn">
          <div className="flex items-center justify-between pb-3 border-b border-[#2C3E35]/10">
            <span className="text-xs font-medium text-[#2C3E35]/70">تغییر پرسونا:</span>
            <select
              value={activePersona}
              onChange={(e) => {
                onSelectPersona?.(e.target.value);
                setMobileMenuOpen(false);
              }}
              aria-label="انتخاب پرسونا"
              className="bg-white text-xs font-semibold text-[#2C3E35] border border-[#D4A373]/40 rounded-lg py-1.5 px-2"
            >
              <option value="sara">👩‍🦰 سارا (صاحب‌خانه)</option>
              <option value="arash">👨‍🎨 آرش (طراح مستقل)</option>
              <option value="kamran">👷‍♂️ کامران (سازنده مسکن)</option>
            </select>
          </div>

          <div className="space-y-1">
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
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => {
              onNavigate?.('dashboard');
              setMobileMenuOpen(false);
            }}
            className="w-full bg-[#D4A373] text-[#2C3E35] font-bold py-3 rounded-xl shadow text-center flex items-center justify-center gap-2"
          >
            <span>ورود به داشبورد رندر</span>
            <Sparkles className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
};
