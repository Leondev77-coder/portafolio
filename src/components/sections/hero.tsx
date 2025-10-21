'use client';

import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import Link from 'next/link';
import { AnimatedScrollView } from '../animated-scroll-view';

export function Hero() {
  const t = useTranslation();

  const socialLinks = [
    { name: 'GitHub', icon: Github, url: 'https://github.com' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com' },
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com' },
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
              <a href="mailto:contact@example.com">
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
