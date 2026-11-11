import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { Experience } from '@/components/sections/Experience';
import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/Projects';
import { Skills } from '@/components/sections/Skills';
import { Reveal } from '@/components/ui/Reveal';
import { MAIN_CONTENT_ID } from '@/content/site';

export default function Home() {
  return (
    // tabIndex -1: the skip link moves focus here, so the next Tab continues
    // inside the content. It isn't interactive, so it gets no focus ring.
    <main
      id={MAIN_CONTENT_ID}
      tabIndex={-1}
      className="mx-auto w-full max-w-5xl flex-1 px-4 outline-none sm:px-6"
    >
      <Hero />
      <Reveal>
        <About />
      </Reveal>
      <Projects />
      <Reveal>
        <Experience />
      </Reveal>
      <Reveal>
        <Skills />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
    </main>
  );
}
