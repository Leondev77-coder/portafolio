'use client';

import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';
import { AnimatedScrollView } from '../animated-scroll-view';

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export function Hero() {
  const t = useTranslation();

  const socialLinks = [
    { name: 'GitHub', icon: Github, url: 'https://github.com/Leondev77-coder' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/leon-godoy-055a2838b/' },
    { name: 'X', icon: XIcon, url: 'https://x.com/leon7nn' },
  ];

  return (
    <section id="hero" className="flex min-h-screen items-center py-24 sm:py-32">
      <AnimatedScrollView className="w-full">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-6xl">
            {t.hero.title}
          </h1>
          <p className="mt-4 text-lg text-primary sm:text-xl font-headline">
            {t.hero.subtitle}
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            {t.hero.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="font-semibold mr-2">Skills:</span>
            {t.hero.skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="text-sm">
                {skill}
              </Badge>
            ))}
          </div>
          <div className="mt-10 flex items-center gap-x-6">
            <Button asChild size="lg">
              <Link href="#projects">{t.hero.cta1}</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="mailto:pololeon133@gmail.com">
                {t.hero.cta2} <Mail className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
          <div className="mt-10 flex items-center gap-4">
            {socialLinks.map((link) => (
              <Button
                key={link.name}
                variant="ghost"
                size="icon"
                asChild
                aria-label={link.name}
                className="text-muted-foreground hover:text-foreground"
              >
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  <link.icon className="h-6 w-6" />
                </a>
              </Button>
            ))}
          </div>
        </div>
      </AnimatedScrollView>
    </section>
  );
}
