import { createFileRoute } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { PageShell } from '@/components/academy/PageShell';
import { academyQuery, prefetchAcademy } from '@/lib/public-academy-query';
import { pageHead } from '@/lib/metadata';

export const Route = createFileRoute('/faq')({
  loader: ({ context }) => { prefetchAcademy(context.queryClient); },
  head: () => pageHead('FAQ & Contact', 'Answers about payments, access, sign-in and learning.', '/faq'),
  component: Faq,
});

const questions = [
  ['How do I sign in?', 'Create an account with your email and a password, then verify it using the code emailed to you. If you previously signed in with Google, use Forgot password with the same email to set a password.'],
  ['How do I pay?', 'Contact us through our Facebook Page or Viber and pay there. Send the email you use for your Academy account in the same chat. No payment is made on this website.'],
  ['How do I start learning?', 'Once we confirm your payment, we open the course for your account email. Sign in with that email and open My courses.'],
  ['Do I need technical skills?', 'No. Lessons are step by step and require no coding experience.'],
  ['How long can I access a course?', 'Each course has its own access period, shown with its price on the course page.'],
] as const;

function Faq() {
  const { data } = useQuery(academyQuery);
  const email = data?.settings.find(s => s.key === 'support_email')?.value || 'cc@myanants.com';
  return <PageShell><div>
    <h1 className="text-3xl font-semibold">FAQ & Contact</h1>
    <div className="mt-8 max-w-3xl">
      {questions.map(([question, answer]) => <details key={question} className="border-b py-5">
        <summary className="cursor-pointer font-medium">{question}</summary>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">{answer}</p>
      </details>)}
      {data?.settings.find(s => s.key === 'faq')?.value && <p className="mt-8 whitespace-pre-wrap text-sm text-muted-foreground">{data.settings.find(s => s.key === 'faq')?.value}</p>}
      <h2 className="mt-10 text-xl font-semibold">Contact</h2>
      {email ? <a href={`mailto:${email}`} className="mt-3 block text-sm underline">{email}</a> : <p className="mt-3 text-sm text-muted-foreground">Support contact details will appear before enrollment opens.</p>}
    </div>
  </div></PageShell>;
}
