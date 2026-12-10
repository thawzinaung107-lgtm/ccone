import { useEffect, useState } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { ChevronDown } from 'lucide-react';
import { useSuspenseQuery } from '@tanstack/react-query';
import { academyQuery } from '@/lib/public-academy-query';
import { guideVideo } from '@/lib/guide-video';

type Step = { caption: string; image?: string };
type Flow = { id: string; title: string; steps: Step[] };
// IDs are public deep links (/how-it-works#guide-account, #guide-payment, #guide-password): never rename them.
const flows: Flow[] = [
  { id: 'guide-account', title: 'How to create an account', steps: [
    { caption: 'On the Sign in page, choose Create an account.' },
    { caption: 'Enter your email, Viber / phone number and password. Your password needs at least 10 characters, including a letter and a number.' },
    { caption: 'Enter the code sent to your email and choose Verify email.' },
    { caption: 'Next time, enter your email and password and choose Sign in.' },
  ] },
  { id: 'guide-payment', title: 'How to access a course', steps: [
    { caption: 'Choose a course from All courses and check its price and access period.' },
    { caption: 'Once your course is opened, it appears in My courses. Select a lesson to watch it.' },
    { caption: 'If the course does not appear, check that you signed in with the email you sent us. Contact us on Messenger or Viber if you still need help.' },
  ] },
  { id: 'guide-password', title: 'If you forgot your password', steps: [
    { caption: 'On the Sign in page, choose Forgot password?, enter your email and select Send reset link.' },
    { caption: 'Open the link in your email, enter your new password twice and save it.' },
  ] },
];
const ids = flows.map(f => f.id);

/** Optional extra help, collapsed by default. A matching URL hash opens its section, on direct visits and on later hash changes. */
export function GuideHelp() {
  const [open, setOpen] = useState<string | null>(null);
  const hash = useLocation({ select: l => l.hash });
  useEffect(() => {
    const apply = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!ids.includes(id)) return;
      setOpen(id);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView?.({ block: 'start' }));
    };
    apply();
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, [hash]);
  return <section aria-labelledby="guide-help" className="mt-10 border-t pt-8">
    <h2 id="guide-help" className="text-xl font-semibold leading-9">Need help?</h2>
    <div className="mt-3 divide-y border-y">
      {flows.map(flow => <details key={flow.id} id={flow.id} open={open === flow.id} onToggle={e => { const now = e.currentTarget.open; setOpen(cur => now ? flow.id : cur === flow.id ? null : cur); }} className="group scroll-mt-4">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-2 text-base font-medium leading-8 [&::-webkit-details-marker]:hidden">{flow.title}<ChevronDown aria-hidden="true" className="size-5 shrink-0 transition-transform group-open:rotate-180" /></summary>
        <ol className="grid items-start gap-5 pb-6 pt-2 md:grid-cols-2">
          {flow.steps.map((step, index) => <li key={index} className="min-w-0">
            <div className="flex items-start gap-3"><span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full border text-sm font-semibold tabular-nums">{index + 1}</span><p className="text-[15px] leading-8">{step.caption}</p></div>
            {step.image && <img src={step.image} alt="" loading="lazy" decoding="async" width={340} height={440} className="ml-10 mt-3 h-auto w-[calc(100%-2.5rem)] max-w-[300px] rounded-md border" />}
          </li>)}
        </ol>
        {flow.id === 'guide-password' && <Link to="/auth" search={{ mode: 'forgot' }} className="mb-6 inline-flex min-h-11 items-center text-[15px] underline underline-offset-4">Reset your password →</Link>}
      </details>)}
    </div>
  </section>;
}

export function LearningGuideVideo() {
  const { data } = useSuspenseQuery(academyQuery);
  const media = guideVideo(data.settings.find(s => s.key === 'learning_guide_video' && s.published)?.value);
  if (!media) return null;
  return <section className="mt-10 max-w-3xl"><h2 className="mb-4 text-xl font-semibold leading-9">Watch the guide video</h2>{media.kind === 'mp4' ? <video controls preload="none" src={media.url} className="aspect-video w-full" /> : <iframe title="How to start learning" src={media.url} loading="lazy" allow="fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="aspect-video w-full border-0" />}</section>;
}
