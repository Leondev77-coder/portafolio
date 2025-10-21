'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Textarea } from './ui/textarea';
import { getSmartShopRecommendation } from '@/ai/flows/ai-powered-recommendation-showcase';
import { Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export function SmartShopAiShowcase({ t }: { t: any }) {
  const [visitorProfile, setVisitorProfile] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleGenerate = async () => {
    if (!visitorProfile) return;
    setIsLoading(true);
    setRecommendation('');
    try {
      const result = await getSmartShopRecommendation({ visitorProfile });
      setRecommendation(result.recommendationSummary);
    } catch (error) {
      console.error('Error generating recommendation:', error);
      setRecommendation('Failed to generate recommendation. Please try again.');
    }
    setIsLoading(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Sparkles className="mr-2 h-4 w-4 text-secondary" />
          {t.projects.aiShowcase}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
             <Sparkles className="h-6 w-6 text-primary" />
             {t.aiShowcase.title}
          </DialogTitle>
          <DialogDescription>
            {t.aiShowcase.description}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="grid gap-2">
            <label htmlFor="visitor-profile" className="font-medium">
              {t.aiShowcase.profileLabel}
            </label>
            <Textarea
              id="visitor-profile"
              placeholder={t.aiShowcase.profilePlaceholder}
              value={visitorProfile}
              onChange={(e) => setVisitorProfile(e.target.value)}
              className="min-h-[100px]"
            />
          </div>
          <Button onClick={handleGenerate} disabled={isLoading || !visitorProfile}>
            {isLoading ? t.aiShowcase.generating : t.aiShowcase.generate}
          </Button>

          {(isLoading || recommendation) && (
            <Card>
              <CardHeader>
                <CardTitle>{t.aiShowcase.recommendationTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="space-y-2">
                    <div className="h-4 bg-muted rounded animate-pulse w-full"></div>
                    <div className="h-4 bg-muted rounded animate-pulse w-5/6"></div>
                    <div className="h-4 bg-muted rounded animate-pulse w-3/4"></div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">{recommendation}</p>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
