import { useMemo, useState, type CSSProperties } from 'react';
import {
  SERVICE_CATEGORIES,
  buildWhatsAppUrl,
  type ServiceCategory,
} from '../data/business';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { filterServices } from '../utils/servicesFilter';
import { ArrowUpRightIcon, CloseIcon, SearchIcon, WhatsAppIcon } from './Icons';

export function ServicesSection() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('Todos');
  const { ref, visible } = useScrollReveal<HTMLElement>();

  const filtered = useMemo(
    () => filterServices(query, activeCategory),
    [query, activeCategory],
  );

  const generalPriceWhatsApp = buildWhatsAppUrl(
    'Olá, John Barber! Gostaria de consultar a tabela de valores dos serviços avulsos.',
  );

  return (
    <section
      id="servicos"
      ref={ref}
      className="py-16 sm:py-22 lg:py-24 border-b border-[#E8E3DA] dark:border-[#2C2824]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#171513] dark:text-[#F5F2EC]">
              Nossos Serviços
            </h2>
            <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#57524B] dark:text-[#B5AEA4]">
              Cuidado completo de corte, barba e estética masculina por ordem de chegada.
              Consulte valores avulsos diretamente no WhatsApp.
            </p>
          </div>

          <a
            href={generalPriceWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full border border-[#D8D0C3] dark:border-[#3A352F] bg-[#FFFFFF] dark:bg-[#1B1917] hover:border-[#B8862D] dark:hover:border-[#C89B3C] text-sm font-semibold text-[#171513] dark:text-[#F5F2EC] transition-colors self-start lg:self-auto"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#B8862D] dark:text-[#C89B3C] shrink-0" />
            <span>Consultar valores no WhatsApp</span>
          </a>
        </div>

        {/* Search input (16px on mobile to prevent iOS Safari zoom) + wrapped category filters */}
        <div className="mt-8 max-w-2xl">
          <div className="relative">
            <label htmlFor="service-search" className="sr-only">
              Buscar serviço da John Barber
            </label>
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#787168] dark:text-[#9A9389]" />
            <input
              id="service-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar serviço (ex.: corte, barba, barboterapia, mensalista...)"
              className="w-full min-h-[48px] pl-11 pr-11 rounded-2xl border border-[#E2DBD0] dark:border-[#2C2824] bg-[#FFFFFF] dark:bg-[#1B1917] text-[16px] sm:text-[15px] text-[#171513] dark:text-[#F5F2EC] placeholder:text-[#847C72] dark:placeholder:text-[#8A8379] focus:outline-none focus:border-[#B8862D] dark:focus:border-[#C89B3C] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpar busca de serviços"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full inline-flex items-center justify-center text-[#57524B] dark:text-[#B5AEA4] hover:text-[#171513] dark:hover:text-[#F5F2EC] cursor-pointer"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filtrar serviços por categoria"
            className="mt-3 flex flex-wrap gap-2"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`min-h-[40px] px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C] ${
                    isActive
                      ? 'bg-[#171513] dark:bg-[#C89B3C] text-[#FAF8F5] dark:text-[#121110] font-semibold'
                      : 'bg-[#FFFFFF] dark:bg-[#1B1917] text-[#57524B] dark:text-[#B5AEA4] border border-[#E8E3DA] dark:border-[#2C2824] hover:border-[#B8862D] dark:hover:border-[#C89B3C] hover:text-[#171513] dark:hover:text-[#F5F2EC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Grid (clean static borders, NO Border Beam) */}
        {filtered.length > 0 ? (
          <div
            data-testid="services-grid"
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          >
            {filtered.map((service, idx) => (
              <article
                key={service.id}
                style={{ '--reveal-delay': `${Math.min(idx, 5) * 35}ms` } as CSSProperties}
                className={`reveal-item ${visible ? 'reveal-visible' : ''} rounded-2xl border border-[#E8E3DA] dark:border-[#2C2824] bg-[#FFFFFF] dark:bg-[#1B1917] p-5 sm:p-6 flex flex-col justify-between hover:border-[#C89B3C]/65 dark:hover:border-[#C89B3C]/55 transition-colors`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#787168] dark:text-[#9A9389]">
                    <span className="tabular-nums font-medium">{service.index}</span>
                    <span>{service.category}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-[#171513] dark:text-[#F5F2EC]">
                    {service.name}
                  </h3>

                  {service.note && (
                    <p className="mt-2 text-sm leading-relaxed text-[#57524B] dark:text-[#B5AEA4]">
                      {service.note}
                    </p>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-[#EFEAE1] dark:border-[#26231F]">
                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full min-h-[38px] text-sm font-semibold text-[#8C631B] dark:text-[#C89B3C] hover:text-[#171513] dark:hover:text-[#F5F2EC] transition-colors group"
                  >
                    <span>Consultar valor no WhatsApp</span>
                    <ArrowUpRightIcon className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-[#E8E3DA] dark:border-[#2C2824] bg-[#FFFFFF] dark:bg-[#1B1917] p-8 text-center">
            <p className="text-base font-semibold text-[#171513] dark:text-[#F5F2EC]">
              Nenhum serviço encontrado para &ldquo;{query}&rdquo;.
            </p>
            <p className="mt-1.5 text-sm text-[#57524B] dark:text-[#B5AEA4]">
              Tente outro termo ou visualize todos os 10 serviços disponíveis.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('Todos');
              }}
              className="mt-4 inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-[#171513] dark:bg-[#C89B3C] text-[#FAF8F5] dark:text-[#121110] text-sm font-semibold cursor-pointer"
            >
              Ver todos os serviços
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
