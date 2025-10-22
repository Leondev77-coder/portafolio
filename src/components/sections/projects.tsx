'use client';

import { useTranslation } from '@/hooks/use-translation';
import { projects, Project as ProjectType } from '@/lib/projects';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AnimatedScrollView } from '../animated-scroll-view';
import { SmartShopAiShowcase } from '../smart-shop-ai-showcase';

function ProjectCard({ project, index, t }: { project: ProjectType; index: number; t: any }) {
  const { language } = useTranslation();
  const image = PlaceHolderImages.find((img) => img.id === project.image);
  const isReversed = index % 2 !== 0;

  return (
    <AnimatedScrollView className="w-full">
      <div className={cn(
        "grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center",
        isReversed && "md:[direction:rtl]"
      )}>
        <div className="[direction:ltr] rounded-lg overflow-hidden group shadow-lg">
          <a href={project.link} target="_blank" rel="noopener noreferrer">
            <Image
              src={image?.imageUrl || ''}
              alt={project.title[language] || "Project image"}
              width={1200}
              height={800}
              className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={image?.imageHint}
            />
          </a>
        </div>
        <div className="[direction:ltr]">
          <h3 className="text-2xl font-bold font-headline text-primary">
            {project.title[language]}
          </h3>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            {project.description[language]}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-4">
            <Button asChild>
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                {t.projects.cta}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            {project.isAIRelated && <SmartShopAiShowcase t={t} />}
          </div>
        </div>
      </div>
    </AnimatedScrollView>
  );
}

export function Projects() {
  const t = useTranslation();

  return (
    <section id="projects" className="py-24 sm:py-32">
      <AnimatedScrollView>
        <h2 className="text-3xl font-bold tracking-tight text-center font-headline sm:text-4xl">
          {t.projects.title}
        </h2>
      </AnimatedScrollView>

      <div className="mt-16 sm:mt-24 space-y-24">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} t={t} />
        ))}
      </div>
    </section>
  );
}
