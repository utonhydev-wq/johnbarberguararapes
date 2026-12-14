import { ClubSection } from './components/ClubSection';
import { FaqSection } from './components/FaqSection';
import { FloatingAssistant } from './components/FloatingAssistant';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ScheduleLocationSection } from './components/ScheduleLocationSection';
import { ServicesSection } from './components/ServicesSection';
import { useLiveStatus } from './hooks/useLiveStatus';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const liveStatus = useLiveStatus(30_000);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#FAF8F5] text-[#171513] dark:bg-[#121110] dark:text-[#F5F2EC] transition-colors duration-200">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#C89B3C] focus:text-[#171513] focus:font-semibold focus:text-sm"
      >
        Pular para o conteúdo principal
      </a>

      <Header isDark={isDark} onToggleTheme={toggleTheme} liveStatus={liveStatus} />

      <main id="conteudo-principal" className="flex-1">
        <HeroSection liveStatus={liveStatus} />
        <ClubSection />
        <ServicesSection />
        <ScheduleLocationSection liveStatus={liveStatus} />
        <FaqSection />
      </main>

      <Footer />

      <FloatingAssistant liveStatus={liveStatus} />
    </div>
  );
}
