import type { CSSProperties } from 'react';
import { BUSINESS, WEEKLY_SCHEDULE } from '../data/business';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { LiveBusinessStatus } from '../utils/businessHours';
import {
  ArrowUpRightIcon,
  GoogleStarIcon,
  MapPinIcon,
} from './Icons';

interface ScheduleLocationSectionProps {
  liveStatus: LiveBusinessStatus;
}

export function ScheduleLocationSection({ liveStatus }: ScheduleLocationSectionProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="horarios"
      ref={ref}
      className="py-16 sm:py-22 lg:py-24 border-b border-[#E8E3DA] dark:border-[#2C2824]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Horários card */}
          <div
            style={{ '--reveal-delay': '0ms' } as CSSProperties}
            className={`reveal-item ${visible ? 'reveal-visible' : ''} lg:col-span-6 rounded-3xl border border-[#E8E3DA] dark:border-[#2C2824] bg-[#FFFFFF] dark:bg-[#1B1917] p-6 sm:p-8 flex flex-col justify-between`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-[clamp(1.6rem,2.8vw,2.2rem)] font-semibold leading-tight text-[#171513] dark:text-[#F5F2EC]">
                  Horário de Funcionamento
                </h2>

                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#171513] dark:text-[#F5F2EC]">
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 rounded-full ${
                      liveStatus.isOpen
                        ? 'bg-emerald-600 dark:bg-emerald-400'
                        : 'bg-rose-600 dark:bg-rose-400'
                    }`}
                  />
                  <span className="tabular-nums">{liveStatus.badgeText}</span>
                </div>
              </div>

              <p className="mt-2 text-sm text-[#57524B] dark:text-[#B5AEA4]">
                Aberto todos os dias no Shopping Guararapes, seguindo o horário de Brasília.
              </p>

              <dl className="mt-6 divide-y divide-[#EFEAE1] dark:divide-[#26231F]">
                {WEEKLY_SCHEDULE.map((item) => {
                  const isToday = item.dayIndex === liveStatus.dayIndex;
                  return (
                    <div
                      key={item.dayIndex}
                      data-today={isToday ? 'true' : undefined}
                      className={`py-3 flex items-center justify-between gap-4 text-sm ${
                        isToday
                          ? 'px-3 -mx-3 rounded-xl bg-[#F5F0E6] dark:bg-[#24201B] font-semibold text-[#171513] dark:text-[#F5F2EC]'
                          : 'text-[#57524B] dark:text-[#B5AEA4]'
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{item.label}</span>
                        {isToday && (
                          <span className="text-[11px] font-semibold text-[#9A6E20] dark:text-[#C89B3C]">
                            Hoje
                          </span>
                        )}
                      </dt>
                      <dd className="tabular-nums font-medium text-[#171513] dark:text-[#F5F2EC]">
                        {item.hours}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <p className="mt-5 pt-4 border-t border-[#EFEAE1] dark:border-[#26231F] text-xs text-[#57524B] dark:text-[#B5AEA4]">
              Segunda a Sábado: 09:00 às 22:00 · Domingo: 09:00 às 21:00
            </p>
          </div>

          {/* Localização card */}
          <div
            id="localizacao"
            style={{ '--reveal-delay': '40ms' } as CSSProperties}
            className={`reveal-item ${visible ? 'reveal-visible' : ''} relative lg:col-span-6 rounded-3xl border border-[#E8E3DA] dark:border-[#2C2824] bg-[#FFFFFF] dark:bg-[#1B1917] p-6 sm:p-8 flex flex-col justify-between overflow-hidden`}
          >
            {/* Subtle architectural corner brackets */}
            <span aria-hidden="true" className="pointer-events-none absolute top-4 right-4 w-4 h-4 border-t border-r border-[#C89B3C]/55" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-4 w-4 h-4 border-b border-r border-[#C89B3C]/55" />

            <div>
              <h2 className="font-display text-[clamp(1.6rem,2.8vw,2.2rem)] font-semibold leading-tight text-[#171513] dark:text-[#F5F2EC]">
                Onde Estamos
              </h2>
              <p className="mt-2 text-sm text-[#57524B] dark:text-[#B5AEA4]">
                Fácil acesso dentro do Shopping Guararapes, com toda a comodidade do centro de compras.
              </p>

              <address className="not-italic mt-6 space-y-4">
                <div>
                  <p className="text-xs font-medium text-[#787168] dark:text-[#9A9389]">
                    Ponto de referência
                  </p>
                  <p className="mt-1 text-lg font-semibold text-[#171513] dark:text-[#F5F2EC]">
                    {BUSINESS.address.mall} — {BUSINESS.address.reference}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#787168] dark:text-[#9A9389]">
                    Endereço completo
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed text-[#3F3B36] dark:text-[#D5CFC6]">
                    {BUSINESS.address.street}
                    <br />
                    {BUSINESS.address.neighborhood}, {BUSINESS.address.cityState}
                    <br />
                    {BUSINESS.address.zip}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EFEAE1] dark:border-[#26231F]">
                  <p className="text-sm font-semibold text-[#9A6E20] dark:text-[#C89B3C]">
                    {BUSINESS.serviceModel}
                  </p>
                  <p className="mt-1 text-sm text-[#57524B] dark:text-[#B5AEA4]">
                    {BUSINESS.serviceModelDetail} — basta vir direto até a nossa loja.
                  </p>
                </div>
              </address>
            </div>

            <div className="mt-7 pt-2">
              <a
                href={BUSINESS.links.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-full bg-[#171513] dark:bg-[#F5F2EC] hover:bg-[#2C2824] dark:hover:bg-[#E5DFD5] text-[#FAF8F5] dark:text-[#121110] text-sm font-semibold text-center leading-snug box-border overflow-hidden transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
              >
                <MapPinIcon className="w-4 h-4 shrink-0" />
                <span>Abrir no Google Maps</span>
                <ArrowUpRightIcon className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* Dedicated Google Review block (strictly zero invented ratings or testimonials) */}
        <div
          style={{ '--reveal-delay': '80ms' } as CSSProperties}
          className={`reveal-item ${visible ? 'reveal-visible' : ''} mt-6 lg:mt-8 rounded-3xl border border-[#E8E3DA] dark:border-[#2C2824] bg-[#F5F0E6] dark:bg-[#1B1917] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6`}
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-[#9A6E20] dark:text-[#C89B3C]">
              <GoogleStarIcon className="w-5 h-5 shrink-0" />
              <span className="text-sm font-semibold">Avaliação no Google</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#171513] dark:text-[#F5F2EC]">
              Já cortou com a John Barber? Conte como foi sua experiência.
            </h3>
            <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#57524B] dark:text-[#B5AEA4]">
              Sua avaliação no Google ajuda outros clientes do Shopping Guararapes a conhecerem o nosso atendimento.
            </p>
          </div>

          <a
            href={BUSINESS.links.googleReview}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 w-full md:w-auto min-h-[48px] px-6 py-3.5 rounded-full bg-[#C89B3C] hover:bg-[#B8862D] text-[#171513] text-sm font-semibold text-center leading-snug box-border overflow-hidden shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
          >
            <GoogleStarIcon className="w-4 h-4 shrink-0" />
            <span>Avaliar no Google</span>
            <ArrowUpRightIcon className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
