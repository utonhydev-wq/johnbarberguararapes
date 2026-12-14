import { useState, type CSSProperties } from 'react';
import { FAQ_ITEMS } from '../data/business';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { PlusIcon } from './Icons';

export function FaqSection() {
  // Mandatory rule: all FAQ items start strictly closed (null, never 0)
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { ref, visible } = useScrollReveal<HTMLElement>();

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="duvidas"
      ref={ref}
      className="py-16 sm:py-22 lg:py-24 border-b border-[#E8E3DA] dark:border-[#2C2824]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#171513] dark:text-[#F5F2EC]">
            Dúvidas Frequentes
          </h2>
          <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#57524B] dark:text-[#B5AEA4]">
            Respostas diretas sobre nosso atendimento por ordem de chegada, Clube John Barber,
            horários e localização.
          </p>
        </div>

        <div className="mt-8 divide-y divide-[#E8E3DA] dark:divide-[#2C2824] border-y border-[#E8E3DA] dark:border-[#2C2824]">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                key={item.question}
                style={{ '--reveal-delay': `${index * 35}ms` } as CSSProperties}
                className={`reveal-item ${visible ? 'reveal-visible' : ''}`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(index)}
                    className="w-full py-5 min-h-[60px] flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C] rounded-lg"
                  >
                    <span className="text-base sm:text-[17px] font-semibold leading-snug text-[#171513] dark:text-[#F5F2EC] group-hover:text-[#9A6E20] dark:group-hover:text-[#C89B3C] transition-colors">
                      {item.question}
                    </span>

                    {/* Circular + button in brand gold rotating 45deg into × (no chevrons) */}
                    <span
                      aria-hidden="true"
                      className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'border-[#C89B3C] bg-[#C89B3C]/12 text-[#9A6E20] dark:text-[#C89B3C]'
                          : 'border-[#D8D0C3] dark:border-[#3A352F] text-[#B8862D] dark:text-[#C89B3C] group-hover:border-[#C89B3C]'
                      }`}
                    >
                      <PlusIcon
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-45' : 'rotate-0'
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-10 text-sm sm:text-[15px] leading-relaxed text-[#57524B] dark:text-[#B5AEA4]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
