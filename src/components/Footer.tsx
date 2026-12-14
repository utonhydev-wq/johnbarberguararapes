import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { BrandLogo } from './BrandLogo';
import {
  GoogleStarIcon,
  InstagramIcon,
  MapPinIcon,
  WhatsAppIcon,
} from './Icons';

const FOOTER_NAV = [
  { href: '#inicio', label: 'Início' },
  { href: '#clube', label: 'Clube John Barber' },
  { href: '#servicos', label: 'Nossos Serviços' },
  { href: '#horarios', label: 'Horários' },
  { href: '#localizacao', label: 'Localização' },
  { href: '#duvidas', label: 'Dúvidas' },
] as const;

export function Footer() {
  const footerWhatsApp = buildWhatsAppUrl(
    'Olá, John Barber! Vim pelo site e gostaria de falar com a equipe.',
  );

  return (
    <footer className="bg-[#F4EFE7] dark:bg-[#161412] pt-14 pb-[calc(7rem+env(safe-area-inset-bottom))] sm:pb-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E4DDD2] dark:border-[#2C2824]">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <BrandLogo sizeClass="w-14 h-14" />
              <div>
                <p className="font-display text-lg font-semibold text-[#171513] dark:text-[#F5F2EC]">
                  {BUSINESS.brandFull}
                </p>
                <p className="text-xs font-medium text-[#9A6E20] dark:text-[#C89B3C]">
                  {BUSINESS.tagline}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#57524B] dark:text-[#B5AEA4] max-w-sm">
              {BUSINESS.address.full}
            </p>
            <p className="mt-2 text-sm font-medium text-[#171513] dark:text-[#F5F2EC]">
              {BUSINESS.serviceModel}
            </p>
          </div>

          {/* Anchor navigation */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-[#171513] dark:text-[#F5F2EC]">
              Navegação
            </h2>
            <ul className="mt-3.5 space-y-2">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex items-center min-h-[36px] text-sm text-[#57524B] dark:text-[#B5AEA4] hover:text-[#9A6E20] dark:hover:text-[#C89B3C] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official external channels with inline SVG icons */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-[#171513] dark:text-[#F5F2EC]">
              Canais Oficiais
            </h2>
            <div className="mt-3.5 flex flex-col gap-2.5">
              <a
                href={footerWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 min-h-[44px] px-4 rounded-xl border border-[#E4DDD2] dark:border-[#2C2824] bg-[#FFFFFF] dark:bg-[#1B1917] hover:border-[#C89B3C] text-sm font-medium text-[#171513] dark:text-[#F5F2EC] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#B8862D] dark:text-[#C89B3C] shrink-0" />
                <span>WhatsApp {BUSINESS.phoneDisplay}</span>
              </a>

              <a
                href={BUSINESS.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 min-h-[44px] px-4 rounded-xl border border-[#E4DDD2] dark:border-[#2C2824] bg-[#FFFFFF] dark:bg-[#1B1917] hover:border-[#C89B3C] text-sm font-medium text-[#171513] dark:text-[#F5F2EC] transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-[#B8862D] dark:text-[#C89B3C] shrink-0" />
                <span>Instagram {BUSINESS.instagramHandle}</span>
              </a>

              <a
                href={BUSINESS.links.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 min-h-[44px] px-4 rounded-xl border border-[#E4DDD2] dark:border-[#2C2824] bg-[#FFFFFF] dark:bg-[#1B1917] hover:border-[#C89B3C] text-sm font-medium text-[#171513] dark:text-[#F5F2EC] transition-colors"
              >
                <MapPinIcon className="w-4 h-4 text-[#B8862D] dark:text-[#C89B3C] shrink-0" />
                <span>Localização no Google Maps</span>
              </a>

              <a
                href={BUSINESS.links.googleReview}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 min-h-[44px] px-4 rounded-xl border border-[#E4DDD2] dark:border-[#2C2824] bg-[#FFFFFF] dark:bg-[#1B1917] hover:border-[#C89B3C] text-sm font-medium text-[#171513] dark:text-[#F5F2EC] transition-colors"
              >
                <GoogleStarIcon className="w-4 h-4 text-[#B8862D] dark:text-[#C89B3C] shrink-0" />
                <span>Avaliar no Google</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#6B655D] dark:text-[#9A9389]">
          <p>© {BUSINESS.brandFull} · {BUSINESS.established}</p>
          <p className="tabular-nums">Seg–Sáb 09:00–22:00 · Dom 09:00–21:00</p>
        </div>
      </div>
    </footer>
  );
}
