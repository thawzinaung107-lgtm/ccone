import { Component, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { BookOpen, LogIn, Mail, MessageCircle, Phone, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { academyQuery } from '@/lib/public-academy-query';
import { enrollmentContacts } from '@/lib/enrollment-contact';
import { ProgressivePublicData } from './PublicLoading';
import { ENROLL_HEADING, EnrollSteps, SameEmailNote } from './EnrollSteps';
import { GuideHelp, LearningGuideVideo } from '@/components/home/VisualLearningGuides';

const wide = 'h-auto min-h-12 w-full whitespace-normal py-2 text-[15px] leading-7';
type Setting = { key: string; value: string; published: boolean };

/** Messenger / Viber from published settings; the support email appears only when neither is published. */
export function GuideContacts({ settings }: { settings: Setting[] }) {
  const c = enrollmentContacts(settings);
  return <>
    {c.messenger && <Button asChild className={wide}><a href={c.messenger} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Contact us on Messenger</a></Button>}
    {c.viber && <Button asChild variant={c.messenger ? 'outline' : 'default'} className={wide}><a href={c.viber.href}><Phone aria-hidden="true" /><span>Contact us on Viber<span className="block text-xs font-normal opacity-80" lang="en">{c.viber.label}</span></span></a></Button>}
    {!c.messenger && !c.viber && <Button asChild variant="outline" className={wide}><a href={`mailto:${c.supportEmail}`}><Mail aria-hidden="true" />Contact us by email</a></Button>}
  </>;
}
function LoadedContacts() { const { data } = useSuspenseQuery(academyQuery); return <GuideContacts settings={data.settings} />; }
/** If contact settings cannot be read, keep a working way to reach the Academy instead of an error box. */
class ContactFallback extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  override render() { return this.state.failed ? <GuideContacts settings={[]} /> : this.props.children; }
}

/** Signed-in learners go straight to their courses; nobody signed in is sent to the sign-in page. */
export function GuideAccountActions() {
  const { user } = useAuth();
  if (user) return <Button asChild className={wide}><Link to="/dashboard"><PlayCircle aria-hidden="true" />Go to My courses</Link></Button>;
  return <>
    <Button asChild className={wide}><Link to="/auth"><LogIn aria-hidden="true" />Sign in</Link></Button>
    <Button asChild variant="outline" className={wide}><Link to="/auth" search={{ mode: 'signup' }}>Create an account</Link></Button>
  </>;
}

export function HowItWorksGuide() {
  const contactsLoading = <p role="status" className="flex min-h-12 items-center text-sm text-muted-foreground">Loading Messenger / Viber links…</p>;
  return <div className="mx-auto max-w-5xl">
    <h1 className="text-2xl font-semibold leading-[1.6] md:text-4xl md:leading-[1.5]">{ENROLL_HEADING}</h1>
    <div className="mt-6 md:mt-8">
      <EnrollSteps as="h2" cards actions={[
        <>
          <Button asChild variant="outline" className={wide}><Link to="/courses"><BookOpen aria-hidden="true" />Browse courses</Link></Button>
          <ContactFallback><ProgressivePublicData fallback={contactsLoading}><LoadedContacts /></ProgressivePublicData></ContactFallback>
        </>,
        null,
        <GuideAccountActions />,
      ]} />
    </div>
    <SameEmailNote className="mt-4" />
    <ProgressivePublicData fallback={null}><LearningGuideVideo /></ProgressivePublicData>
    <GuideHelp />
  </div>;
}
