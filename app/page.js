import { fontVariables } from './fonts';
import Nav from '@/components/home/Nav';
import Hero from '@/components/home/Hero';
import AskAi from '@/components/home/AskAi';
import Features from '@/components/home/Features';
import Philosophy from '@/components/home/Philosophy';
import Pricing from '@/components/home/Pricing';
import Cta from '@/components/home/Cta';
import Footer from '@/components/home/Footer';

export const metadata = {
  title: 'MiniDesk: tasks, notes and work logs with built-in AI',
  description:
    'Keep your tasks, notes and work logs in one place, then ask the built-in AI what you did, what is pending or where you wrote something down.',
};

export default function Home() {
  return (
    <div className={`home ${fontVariables} min-h-screen bg-white text-night`}>
      <Nav />
      <main>
        <Hero />
        <AskAi />
        <Features />
        <Philosophy />
        <Pricing />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
