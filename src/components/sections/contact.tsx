'use client';

import { useTranslation } from '@/hooks/use-translation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { sendContactMessage } from '@/app/actions';
import { AnimatedScrollView } from '../animated-scroll-view';
import { useState } from 'react';

export function Contact() {
  const t = useTranslation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formSchema = z.object({
    name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
    email: z.string().email({ message: 'Please enter a valid email.' }),
    message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    const result = await sendContactMessage(values);
    if (result.success) {
      toast({
        title: 'Success!',
        description: t.contact.form.success,
      });
      form.reset();
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: t.contact.form.error,
      });
    }
    setIsSubmitting(false);
  }

  return (
    <section id="contact" className="py-24 sm:py-32">
       <AnimatedScrollView className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl text-primary">
          {t.contact.title}
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          {t.contact.description}
        </p>
      </AnimatedScrollView>
      <AnimatedScrollView className="max-w-2xl mx-auto mt-16">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.contact.form.name}</FormLabel>
                  <FormControl>
                    <Input placeholder={t.contact.form.namePlaceholder} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.contact.form.email}</FormLabel>
                  <FormControl>
                    <Input placeholder={t.contact.form.emailPlaceholder} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.contact.form.message}</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={t.contact.form.messagePlaceholder}
                      className="min-h-[150px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : t.contact.form.submit}
            </Button>
          </form>
        </Form>
      </AnimatedScrollView>
    </section>
  );
}
