import { useEffect, useRef, useState, type FormEvent } from 'react';
import { buildWhatsAppUrl } from '../data/business';
import type { LiveBusinessStatus } from '../utils/businessHours';
import {
  QUICK_REPLIES,
  generateAssistantReply,
  getInitialAssistantMessage,
  type AssistantAction,
} from '../utils/chatAssistant';
import { BrandLogo } from './BrandLogo';
import {
  ArrowUpRightIcon,
  ChatBubbleIcon,
  CloseIcon,
  MapPinIcon,
  SendIcon,
  WhatsAppIcon,
} from './Icons';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  actions?: AssistantAction[];
}

interface FloatingAssistantProps {
  liveStatus: LiveBusinessStatus;
}

export function FloatingAssistant({ liveStatus }: FloatingAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const initial = getInitialAssistantMessage();
    return [
      {
        id: 'welcome',
        sender: 'assistant',
        text: initial.text,
        actions: initial.actions,
      },
    ];
  });

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const reply = generateAssistantReply(trimmed);
    const nowId = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    setMessages((prev) => [
      ...prev,
      { id: `u-${nowId}`, sender: 'user', text: trimmed },
      {
        id: `a-${nowId}`,
        sender: 'assistant',
        text: reply.text,
        actions: reply.actions,
      },
    ]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const floatingWhatsAppHref = buildWhatsAppUrl(
    'Olá, John Barber! Vim pelo site e gostaria de atendimento.',
  );

  return (
    <>
      {/* Compact rounded Virtual Assistant Chat Window */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="Atendente Virtual John Barber"
          data-testid="assistant-dialog"
          className="animate-chat-in fixed right-3 sm:right-5 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-[60] w-[min(86vw,325px)] sm:w-[330px] max-h-[min(390px,calc(100dvh-10.5rem))] rounded-[24px] flex flex-col overflow-hidden origin-bottom-right bg-[#FFFFFF] dark:bg-[#1B1917] border border-[#E4DDD2] dark:border-[#2F2B26] shadow-[0_20px_50px_rgba(23,21,19,0.22)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
        >
          {/* Fixed Header (shrink-0) */}
          <div className="shrink-0 px-4 py-3 bg-[#171513] dark:bg-[#141210] text-[#F5F2EC] flex items-center justify-between gap-2 border-b border-[#2C2824]">
            <div className="flex items-center gap-2.5 min-w-0">
              <BrandLogo sizeClass="w-8 h-8" />
              <div className="min-w-0">
                <p className="text-[13px] font-semibold leading-tight text-[#F5F2EC]">
                  Atendimento John Barber
                </p>
                <p className="text-[11px] leading-tight text-[#CFC8BC] mt-0.5 tabular-nums">
                  {liveStatus.shortBadgeText}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fechar janela de atendimento"
              className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[#CFC8BC] hover:text-[#FFFFFF] hover:bg-white/10 transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable messages + quick-reply chips INSIDE scrollable flow */}
          <div
            ref={scrollContainerRef}
            className="flex-1 min-h-0 overflow-y-auto chat-scroll px-3.5 py-3 space-y-2.5 bg-[#FAF8F5] dark:bg-[#151311]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-3 py-2 text-[12.5px] leading-[1.45] whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-[#171513] dark:bg-[#C89B3C] text-[#FAF8F5] dark:text-[#121110] rounded-br-sm font-medium'
                      : 'bg-[#FFFFFF] dark:bg-[#1E1C19] text-[#171513] dark:text-[#F5F2EC] border border-[#E8E3DA] dark:border-[#2C2824] rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5 max-w-[92%]">
                    {msg.actions.map((action) => (
                      <a
                        key={`${msg.id}-${action.label}`}
                        href={action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 min-h-[32px] px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-colors ${
                          action.kind === 'whatsapp'
                            ? 'bg-[#C89B3C] hover:bg-[#B8862D] text-[#171513]'
                            : 'bg-[#FFFFFF] dark:bg-[#1E1C19] border border-[#D8D0C3] dark:border-[#3A352F] text-[#171513] dark:text-[#F5F2EC] hover:border-[#C89B3C]'
                        }`}
                      >
                        {action.kind === 'whatsapp' && (
                          <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                        )}
                        {action.kind === 'maps' && (
                          <MapPinIcon className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span>{action.label}</span>
                        {action.kind !== 'whatsapp' && (
                          <ArrowUpRightIcon className="w-3 h-3 shrink-0" />
                        )}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Quick-reply chips INSIDE scrollable messages area */}
            <div className="grid grid-cols-2 gap-1.5 w-full pt-1">
              {QUICK_REPLIES.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => sendMessage(chip.prompt)}
                  className="w-full min-h-[32px] px-2.5 py-1.5 text-[11px] font-medium leading-none whitespace-nowrap overflow-hidden box-border rounded-xl border border-[#DDD5C7] dark:border-[#322E29] bg-[#FFFFFF] dark:bg-[#1E1C19] text-[#171513] dark:text-[#F5F2EC] hover:border-[#C89B3C] hover:text-[#9A6E20] dark:hover:text-[#C89B3C] transition-colors text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C89B3C]"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* Fixed Input Bar (shrink-0) */}
          <form
            onSubmit={handleSubmit}
            className="shrink-0 p-2.5 bg-[#FFFFFF] dark:bg-[#1B1917] border-t border-[#E8E3DA] dark:border-[#2C2824] flex items-center gap-2"
          >
            <label htmlFor="assistant-input" className="sr-only">
              Digite sua pergunta para a John Barber
            </label>
            <input
              ref={inputRef}
              id="assistant-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pergunte sobre planos, horários..."
              className="flex-1 min-w-0 h-10 px-3 rounded-full border border-[#E2DBD0] dark:border-[#2F2B26] bg-[#FAF8F5] dark:bg-[#141210] text-[16px] sm:text-[13px] text-[#171513] dark:text-[#F5F2EC] placeholder:text-[#847C72] dark:placeholder:text-[#8A8379] focus:outline-none focus:border-[#C89B3C]"
            />
            <button
              type="submit"
              aria-label="Enviar mensagem"
              className="w-10 h-10 rounded-full bg-[#C89B3C] hover:bg-[#B8862D] text-[#171513] inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
            >
              <SendIcon className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      {/* Bottom-right floating stack respecting env(safe-area-inset-bottom) */}
      <div className="fixed right-3 sm:right-5 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 flex flex-col items-end gap-3">
        {/* Virtual Assistant circular launcher — disappears when chat window is open */}
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Abrir atendente virtual John Barber"
            data-testid="assistant-launcher"
            className="w-[52px] h-[52px] rounded-full bg-[#171513] dark:bg-[#1F1C19] text-[#F5F2EC] border border-[#C89B3C]/60 shadow-[0_10px_28px_rgba(23,21,19,0.24)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.6)] hover:border-[#C89B3C] hover:scale-[1.03] transition-transform duration-150 inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
          >
            <ChatBubbleIcon className="w-5 h-5 text-[#E5BF68]" />
          </button>
        )}

        {/* Official Floating WhatsApp FAB with soft-pulse every 4s */}
        <a
          href={floatingWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com a John Barber no WhatsApp"
          className="relative w-[54px] h-[54px] rounded-full bg-[#1F9D55] hover:bg-[#198748] text-white shadow-[0_10px_28px_rgba(25,135,72,0.34)] inline-flex items-center justify-center transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
        >
          <span
            aria-hidden="true"
            className="animate-soft-pulse pointer-events-none absolute inset-0 rounded-full bg-[#1F9D55]"
          />
          <WhatsAppIcon className="relative w-6 h-6" />
        </a>
      </div>
    </>
  );
}
