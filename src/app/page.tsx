import { About } from '@/components/sections/About';
import { Hero } from '@/components/sections/Hero';

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-6">
      <Hero />
      <About />
    </main>
  );
}
