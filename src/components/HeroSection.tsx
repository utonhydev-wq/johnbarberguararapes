import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import type { LiveBusinessStatus } from '../utils/businessHours';
import { BrandLogo } from './BrandLogo';
import {
  ArrowUpRightIcon,
  EditorialBarberLineArt,
  MapPinIcon,
  WhatsAppIcon,
} from './Icons';

interface HeroSectionProps {
  liveStatus: LiveBusinessStatus;
}

export function HeroSection({ liveStatus }: HeroSectionProps) {
  const heroWhatsAppHref = buildWhatsAppUrl(
    'Olá, John Barber! Vim pelo site e gostaria de mais informações.',
  );

  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-20 lg:pb-24 border-b border-[#E8E3DA] dark:border-[#2C2824]"
    >
      {/* Subtle authorial architectural grid & hairline accents */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-architectural-grid opacity-80 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#FAF8F5] dark:from-[#121110] to-transparent pointer-events-none"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Primary editorial column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Mobile-first crisp circular emblem with organic outer float */}
            <div className="flex lg:hidden items-center gap-4 mb-6">
              <div className="relative inline-flex items-center justify-center shrink-0 hero-logo-float">
                <span
                  aria-hidden="true"
                  className="hero-logo-glow pointer-events-none absolute -inset-1.5 rounded-full bg-[#C89B3C]/15 ring-1 ring-[#C89B3C]/30"
                />
                <BrandLogo
                  sizeClass="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40"
                  className="!border-[#C89B3C]/50 shadow-lg hover:!border-[#C89B3C] hover:shadow-xl"
                  priority
                  noScale
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold tracking-wide text-[#9A6E20] dark:text-[#C89B3C]">
                  {BUSINESS.established}
                </span>
                <span className="mt-0.5 text-sm font-medium leading-snug text-[#57524B] dark:text-[#B5AEA4]">
                  {BUSINESS.address.mall} · {BUSINESS.address.reference}
                </span>
              </div>
            </div>

            {/* Desktop unboxed location metadata line */}
            <p className="hidden lg:flex items-center gap-2.5 text-sm font-medium text-[#57524B] dark:text-[#B5AEA4] mb-5">
              <span className="text-[#9A6E20] dark:text-[#C89B3C] font-semibold">
                {BUSINESS.address.mall}
              </span>
              <span aria-hidden="true">·</span>
              <span>{BUSINESS.address.reference}</span>
              <span aria-hidden="true">·</span>
              <span>{BUSINESS.established}</span>
            </p>

            <h1 className="font-display text-[clamp(2.2rem,5.2vw,3.95rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#171513] dark:text-[#F5F2EC] max-w-[16ch]">
              Estilo em cada corte, sem precisar agendar.
            </h1>

            <p className="mt-4 sm:mt-5 text-[15px] sm:text-[17px] leading-[1.6] text-[#57524B] dark:text-[#B5AEA4] max-w-[52ch]">
              No <strong className="font-semibold text-[#171513] dark:text-[#F5F2EC]">Shopping Guararapes</strong>{' '}
              (ao lado da Riachuelo), o atendimento é por ordem de chegada —{' '}
              <strong className="font-semibold text-[#171513] dark:text-[#F5F2EC]">
                sem agendamento, é só chegar!
              </strong>
            </p>

            {/* Primary & Secondary CTAs (zero overflow on mobile) */}
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full">
              <a
                href={heroWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] px-5 py-3.5 rounded-full bg-[#C89B3C] hover:bg-[#B8862D] text-[#171513] font-semibold text-[15px] text-center leading-snug box-border overflow-hidden transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
              >
                <WhatsAppIcon className="w-[19px] h-[19px] shrink-0" />
                <span>Falar no WhatsApp</span>
              </a>

              <a
                href="#clube"
                className="flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] px-5 py-3.5 rounded-full border border-[#D8D0C3] dark:border-[#3A352F] bg-[#FFFFFF] dark:bg-[#1B1917] hover:border-[#B8862D] dark:hover:border-[#C89B3C] text-[#171513] dark:text-[#F5F2EC] font-semibold text-[15px] text-center leading-snug box-border overflow-hidden transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
              >
                <span>Conhecer o Clube</span>
              </a>

              <a
                href={BUSINESS.links.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center sm:justify-start gap-1.5 min-h-[44px] px-2 text-sm font-medium text-[#57524B] dark:text-[#B5AEA4] hover:text-[#9A6E20] dark:hover:text-[#C89B3C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C] rounded"
              >
                <MapPinIcon className="w-4 h-4 text-[#B8862D] dark:text-[#C89B3C] shrink-0" />
                <span>Como chegar</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>

            {/* Quiet factual summary row */}
            <div className="mt-8 pt-6 border-t border-[#E8E3DA] dark:border-[#2C2824] grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 w-full max-w-xl">
              <div>
                <p className="text-xs text-[#57524B] dark:text-[#B5AEA4]">Atendimento</p>
                <p className="mt-0.5 text-sm font-semibold text-[#171513] dark:text-[#F5F2EC]">
                  Ordem de chegada
                </p>
              </div>
              <div>
                <p className="text-xs text-[#57524B] dark:text-[#B5AEA4]">Seg a Sáb</p>
                <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#171513] dark:text-[#F5F2EC]">
                  09:00 às 22:00
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs text-[#57524B] dark:text-[#B5AEA4]">Domingo</p>
                <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#171513] dark:text-[#F5F2EC]">
                  09:00 às 21:00
                </p>
              </div>
            </div>
          </div>

          {/* Right desktop editorial emblem & architectural frame */}
          <div className="hidden lg:flex lg:col-span-5 justify-end">
            <div className="relative w-full max-w-[420px] rounded-3xl border border-[#E8E3DA] dark:border-[#2C2824] bg-[#FFFFFF] dark:bg-[#1B1917] p-8 overflow-hidden">
              {/* Architectural corner brackets */}
              <span aria-hidden="true" className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t border-l border-[#C89B3C]/65" />
              <span aria-hidden="true" className="pointer-events-none absolute top-4 right-4 w-5 h-5 border-t border-r border-[#C89B3C]/65" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-4 left-4 w-5 h-5 border-b border-l border-[#C89B3C]/65" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b border-r border-[#C89B3C]/65" />

              {/* Subtle inline SVG architectural compass & barber line-art framing the emblem */}
              <EditorialBarberLineArt className="pointer-events-none absolute top-1 left-1/2 -translate-x-1/2 w-[236px] h-[236px] text-[#B8862D]/30 dark:text-[#C89B3C]/26" />

              <div className="relative flex flex-col items-center text-center pt-3">
                <div className="relative inline-flex items-center justify-center shrink-0 hero-logo-float">
                  <span
                    aria-hidden="true"
                    className="hero-logo-glow pointer-events-none absolute -inset-2 rounded-full bg-[#C89B3C]/15 ring-1 ring-[#C89B3C]/30"
                  />
                  <BrandLogo
                    sizeClass="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40"
                    className="!border-[#C89B3C]/50 shadow-lg hover:!border-[#C89B3C] hover:shadow-xl"
                    priority
                    noScale
                  />
                </div>

                <p className="mt-6 font-display text-xl font-semibold text-[#171513] dark:text-[#F5F2EC]">
                  {BUSINESS.brandShort}
                </p>
                <p className="mt-1 text-sm text-[#57524B] dark:text-[#B5AEA4]">
                  {BUSINESS.tagline}
                </p>

                <div className="mt-6 pt-5 border-t border-[#E8E3DA] dark:border-[#2C2824] w-full flex flex-col gap-2 text-left">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#57524B] dark:text-[#B5AEA4]">Status agora</span>
                    <span className="font-semibold text-[#171513] dark:text-[#F5F2EC] tabular-nums">
                      {liveStatus.badgeText}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#57524B] dark:text-[#B5AEA4]">Referência</span>
                    <span className="font-semibold text-[#171513] dark:text-[#F5F2EC]">
                      {BUSINESS.address.reference}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#57524B] dark:text-[#B5AEA4]">Clube mensal</span>
                    <span className="font-semibold text-[#9A6E20] dark:text-[#C89B3C] tabular-nums">
                      A partir de R$ 99,90/mês
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
