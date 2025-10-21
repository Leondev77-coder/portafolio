import { Contact } from '@/components/sections/contact';
import { Hero } from '@/components/sections/hero';
import { Projects } from '@/components/sections/projects';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="container mx-auto px-4 md:px-6">
      <Hero />
      <Projects />
      <Separator className="my-24" />
      <Contact />
    </div>
  );
}
