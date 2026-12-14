import { useEffect, useState } from 'react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import type { LiveBusinessStatus } from '../utils/businessHours';
import { BrandLogo } from './BrandLogo';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon, WhatsAppIcon } from './Icons';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  liveStatus: LiveBusinessStatus;
}

const NAV_LINKS = [
  { href: '#clube', label: 'Clube' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#horarios', label: 'Horários' },
  { href: '#localizacao', label: 'Localização' },
  { href: '#duvidas', label: 'Dúvidas' },
] as const;

export function Header({ isDark, onToggleTheme, liveStatus }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const next = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      setScrollProgress(next);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    'Olá, John Barber! Gostaria de falar com a equipe do Shopping Guararapes.',
  );

  return (
    <header className="fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] bg-[#FAF8F5]/92 dark:bg-[#121110]/92 backdrop-blur-md border-b border-[#E8E3DA] dark:border-[#2C2824]">
      {/* Reading progress bar (2px gold, compositor-only scaleX) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-[#E8E3DA]/60 dark:bg-[#2C2824]/70 overflow-hidden pointer-events-none"
      >
        <div
          className="h-full w-full origin-left bg-[#C89B3C] will-change-transform"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-3">
        {/* Brand + Live status */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <a
            href="#inicio"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C] rounded-full shrink-0"
          >
            <BrandLogo sizeClass="w-11 h-11" priority />
            <span className="font-display text-[17px] sm:text-lg font-semibold tracking-tight text-[#171513] dark:text-[#F5F2EC] whitespace-nowrap">
              {BUSINESS.brandShort}
            </span>
          </a>

          {/* Live status indicator (desktop lg+) */}
          <div
            data-testid="live-status-badge"
            className="hidden lg:inline-flex items-center gap-2 text-xs font-medium text-[#171513] dark:text-[#F5F2EC] pl-3 border-l border-[#E8E3DA] dark:border-[#2C2824] whitespace-nowrap shrink-0"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
              {liveStatus.isOpen ? (
                <>
                  <span className="animate-status-pulse absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600 dark:bg-emerald-400" />
                </>
              ) : (
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-600 dark:bg-rose-400" />
              )}
            </span>
            <span className="tabular-nums">{liveStatus.badgeText}</span>
          </div>
        </div>

        {/* Desktop navigation */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-5 lg:gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#57524B] dark:text-[#B5AEA4] hover:text-[#171513] dark:hover:text-[#F5F2EC] transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C89B3C] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
            aria-pressed={isDark}
            className="w-11 h-11 rounded-full border border-[#E8E3DA] dark:border-[#2C2824] bg-[#FFFFFF] dark:bg-[#1B1917] text-[#171513] dark:text-[#F5F2EC] hover:border-[#C89B3C] dark:hover:border-[#C89B3C] transition-colors inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
          >
            {isDark ? <SunIcon className="w-[19px] h-[19px]" /> : <MoonIcon className="w-[19px] h-[19px]" />}
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-full bg-[#171513] dark:bg-[#C89B3C] text-[#FAF8F5] dark:text-[#121110] text-sm font-semibold hover:bg-[#2C2824] dark:hover:bg-[#D8AE52] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile right controls: compact live status + menu button (Theme toggle lives in drawer) */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <div
            data-testid="live-status-mobile"
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#171513] dark:text-[#F5F2EC] whitespace-nowrap shrink-0"
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              {liveStatus.isOpen ? (
                <>
                  <span className="animate-status-pulse absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-emerald-400" />
                </>
              ) : (
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600 dark:bg-rose-400" />
              )}
            </span>
            <span className="tabular-nums">{liveStatus.shortBadgeText}</span>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="w-11 h-11 rounded-full border border-[#E8E3DA] dark:border-[#2C2824] bg-[#FFFFFF] dark:bg-[#1B1917] text-[#171513] dark:text-[#F5F2EC] inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
          >
            {menuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-[#E8E3DA] dark:border-[#2C2824] bg-[#FAF8F5] dark:bg-[#121110] px-4 pt-3 pb-5"
        >
          {/* Dark mode toggle at the top of the mobile menu */}
          <div className="flex items-center justify-between gap-3 pb-3 mb-2 border-b border-[#E8E3DA] dark:border-[#2C2824]">
            <div className="flex items-center gap-2 text-xs font-medium text-[#57524B] dark:text-[#B5AEA4]">
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${
                  liveStatus.isOpen ? 'bg-emerald-600 dark:bg-emerald-400' : 'bg-rose-600 dark:bg-rose-400'
                }`}
              />
              <span className="tabular-nums">{liveStatus.badgeText}</span>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
              aria-pressed={isDark}
              className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-full border border-[#E8E3DA] dark:border-[#2C2824] bg-[#FFFFFF] dark:bg-[#1B1917] text-xs font-semibold text-[#171513] dark:text-[#F5F2EC] cursor-pointer"
            >
              {isDark ? (
                <>
                  <SunIcon className="w-4 h-4 text-[#C89B3C]" />
                  <span>Tema claro</span>
                </>
              ) : (
                <>
                  <MoonIcon className="w-4 h-4 text-[#B8862D]" />
                  <span>Tema escuro</span>
                </>
              )}
            </button>
          </div>

          <nav aria-label="Menu mobile" className="flex flex-col">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="min-h-[44px] flex items-center justify-between px-2 text-base font-medium text-[#171513] dark:text-[#F5F2EC] hover:text-[#B8862D] dark:hover:text-[#C89B3C] border-b border-[#E8E3DA]/60 dark:border-[#2C2824]/60 last:border-b-0 transition-colors"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="pt-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-full bg-[#C89B3C] text-[#171513] font-semibold text-sm text-center leading-snug box-border overflow-hidden"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
