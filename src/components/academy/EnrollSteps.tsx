import type { ReactNode } from 'react';
import { Mail } from 'lucide-react';

/** The one shared how-to-enroll guide. */
export const ENROLL_HEADING = 'How to enroll';
export const ENROLL_STEPS = [
  { number: '1', title: 'Choose a course', body: 'Contact us on Messenger or Viber and pay for your course there.' },
  { number: '2', title: 'Send your email', body: 'Send the email you will use to sign in in the same chat.' },
  { number: '3', title: 'Start learning', body: 'Once your course is opened, sign in with that email and open My courses.' },
] as const;
export const SAME_EMAIL_NOTE = 'If you do not have an account yet, create one with the same email you sent us.';

/** Static three steps. `actions` adds buttons under a step (full page only); `cards` draws each step as a bordered card. */
export function EnrollSteps({ as: Title = 'h3', cards = false, actions = [] }: { as?: 'h2' | 'h3'; cards?: boolean; actions?: readonly ReactNode[] }) {
  return <ol className={`grid md:grid-cols-3 ${cards ? 'gap-4' : 'gap-5 md:gap-8'}`}>
    {ENROLL_STEPS.map((step, index) => <li key={step.number} className={`flex min-w-0 flex-col ${cards ? 'rounded-lg border p-4 md:p-5' : ''}`}>
      <div className="flex items-start gap-3">
        <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-foreground text-lg font-semibold text-background">{step.number}</span>
        <div className="min-w-0">
          <Title className="pt-1 text-lg font-semibold leading-8"><span className="sr-only">{index + 1}. </span>{step.title}</Title>
          <p className="mt-1 text-[15px] leading-8 text-foreground/80">{step.body}</p>
        </div>
      </div>
      {actions[index] && <div className="mt-4 flex flex-col gap-3 md:mt-auto md:pt-5">{actions[index]}</div>}
    </li>)}
  </ol>;
}

export function SameEmailNote({ className = '' }: { className?: string }) {
  return <p className={`flex items-start gap-3 rounded-lg bg-surface px-4 py-3 text-[15px] leading-8 ${className}`}>
    <Mail aria-hidden="true" className="mt-2 size-4 shrink-0" />
    <span>{SAME_EMAIL_NOTE}</span>
  </p>;
}
