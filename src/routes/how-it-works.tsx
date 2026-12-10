import { createFileRoute } from '@tanstack/react-router';
import { PageShell } from '@/components/academy/PageShell';
import { pageHead } from '@/lib/metadata';
import { prefetchAcademy } from '@/lib/public-academy-query';
import { HowItWorksGuide } from '@/components/academy/HowItWorksGuide';

export const Route = createFileRoute('/how-it-works')({
  loader: ({ context }) => { prefetchAcademy(context.queryClient); },
  head: () => pageHead('သင်တန်းအပ်နည်း', 'သင်တန်းရွေးပြီး Messenger သို့မဟုတ် Viber မှ ဆက်သွယ်ကာ အကောင့်အီးမေးလ်ပို့ပြီး သင်တန်းစတင်လေ့လာပါ။', '/how-it-works'),
  errorComponent: () => <p role="alert">Guides could not be loaded. Try again.</p>,
  notFoundComponent: () => <p>Guide not found.</p>,
  component: () => <PageShell><HowItWorksGuide /></PageShell>,
});
