'use client';
import { useTranslation } from '@/hooks/use-translation';
import { Github, Linkedin } from 'lucide-react';
import { Button } from '../ui/button';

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


export function Footer() {
  const t = useTranslation();

  const socialLinks = [
    { name: 'GitHub', icon: Github, url: 'https://github.com/Leondev77-coder' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/leon-godoy-055a2838b/' },
    { name: 'X', icon: XIcon, url: 'https://x.com/leon7nn' },
  ];

  return (
    <footer className="mt-32 border-t border-border/40 py-8">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-6">
        <p className="text-sm text-muted-foreground">{t.footer.copyright}</p>
        <div className="flex items-center gap-2">
          {socialLinks.map((link) => (
            <Button
              key={link.name}
              variant="ghost"
              size="icon"
              asChild
              aria-label={link.name}
            >
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                <link.icon className="h-5 w-5" />
              </a>
            </Button>
          ))}
        </div>
      </div>
    </footer>
  );
}
