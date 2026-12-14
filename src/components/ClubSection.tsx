import type { CSSProperties } from 'react';
import { CLUB_PLANS, buildWhatsAppUrl } from '../data/business';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { CheckMarkIcon, WhatsAppIcon } from './Icons';

export function ClubSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="clube"
      ref={ref}
      className="py-16 sm:py-22 lg:py-24 border-b border-[#E8E3DA] dark:border-[#2C2824]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#171513] dark:text-[#F5F2EC]">
            Clube John Barber
          </h2>
          <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#57524B] dark:text-[#B5AEA4]">
            Assinatura mensal com uso ilimitado de segunda a sexta-feira. Mais economia,
            praticidade e cuidado constante com o seu estilo.
          </p>
        </div>

        {/* 3 Official Club Plans — EXCLUSIVE cards with CSS Border Beam */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {CLUB_PLANS.map((plan, idx) => {
            const delayMs = `${idx * 40}ms`;
            const planHref = buildWhatsAppUrl(plan.whatsappMessage);

            return (
              <article
                key={plan.id}
                data-testid={`club-card-${plan.id}`}
                style={
                  {
                    '--reveal-delay': delayMs,
                  } as CSSProperties
                }
                className={`reveal-item ${visible ? 'reveal-visible' : ''} relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 ${
                  plan.featured
                    ? 'bg-[#171513] text-[#F5F2EC] dark:bg-[#1E1B18] border border-[#C89B3C]/45 shadow-[0_18px_44px_rgba(23,21,19,0.14)] dark:shadow-[0_18px_44px_rgba(0,0,0,0.45)]'
                    : 'bg-[#FFFFFF] text-[#171513] dark:bg-[#1B1917] dark:text-[#F5F2EC] border border-[#E8E3DA] dark:border-[#2C2824]'
                }`}
              >
                {/* Exclusive 1.5px metallic gold Border Beam */}
                <div
                  aria-hidden="true"
                  className={`club-border-beam ${plan.featured ? 'club-border-beam--featured' : ''}`}
                  style={{ '--beam-delay': plan.beamDelay } as CSSProperties}
                />

                <div className="relative">
                  <div className="min-h-[20px] flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`text-[11px] font-semibold tracking-wide ${
                        plan.featured
                          ? 'text-[#E5BF68]'
                          : 'text-[#9A6E20] dark:text-[#C89B3C]'
                      }`}
                    >
                      {plan.featured ? 'Plano em destaque' : 'Assinatura mensal'}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-[22px] xl:text-2xl font-semibold leading-tight ${
                      plan.featured ? 'text-[#F5F2EC]' : 'text-[#171513] dark:text-[#F5F2EC]'
                    }`}
                  >
                    {plan.name}
                  </h3>

                  <p
                    className={`mt-2 text-sm leading-relaxed lg:min-h-[44px] ${
                      plan.featured
                        ? 'text-[#CFC8BC]'
                        : 'text-[#57524B] dark:text-[#B5AEA4]'
                    }`}
                  >
                    {plan.summary}
                  </p>

                  {/* Price display with tabular-nums */}
                  <div className="mt-6 pt-5 border-t border-current/12">
                    <div className="flex items-baseline gap-1 tabular-nums">
                      <span
                        className={`text-sm font-medium ${
                          plan.featured ? 'text-[#CFC8BC]' : 'text-[#57524B] dark:text-[#B5AEA4]'
                        }`}
                      >
                        R$
                      </span>
                      <span
                        className={`font-display text-4xl sm:text-[42px] font-semibold tracking-tight ${
                          plan.featured ? 'text-[#F5F2EC]' : 'text-[#171513] dark:text-[#F5F2EC]'
                        }`}
                      >
                        {plan.priceReais}
                      </span>
                      <span
                        className={`font-display text-xl font-semibold ${
                          plan.featured ? 'text-[#E5BF68]' : 'text-[#9A6E20] dark:text-[#C89B3C]'
                        }`}
                      >
                        {plan.priceCents}
                      </span>
                      <span
                        className={`text-sm ${
                          plan.featured ? 'text-[#CFC8BC]' : 'text-[#57524B] dark:text-[#B5AEA4]'
                        }`}
                      >
                        {plan.period}
                      </span>
                    </div>
                    <p
                      className={`mt-1.5 text-xs font-medium ${
                        plan.featured ? 'text-[#E5BF68]' : 'text-[#9A6E20] dark:text-[#C89B3C]'
                      }`}
                    >
                      {plan.scheduleRule}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5 text-sm leading-snug">
                        <CheckMarkIcon
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            plan.featured ? 'text-[#E5BF68]' : 'text-[#B8862D] dark:text-[#C89B3C]'
                          }`}
                        />
                        <span
                          className={
                            plan.featured
                              ? 'text-[#EFECE6]'
                              : 'text-[#3F3B36] dark:text-[#D5CFC6]'
                          }
                        >
                          {benefit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative mt-8 pt-2">
                  <a
                    href={planHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center gap-2.5 w-full min-h-[48px] px-5 py-3.5 rounded-full text-sm font-semibold text-center leading-snug box-border overflow-hidden transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C] ${
                      plan.featured
                        ? 'btn-shimmer bg-[#C89B3C] hover:bg-[#D8AE52] text-[#171513]'
                        : 'bg-[#171513] dark:bg-[#F5F2EC] hover:bg-[#2C2824] dark:hover:bg-[#E5DFD5] text-[#FAF8F5] dark:text-[#121110]'
                    }`}
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Assinar {plan.name}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
