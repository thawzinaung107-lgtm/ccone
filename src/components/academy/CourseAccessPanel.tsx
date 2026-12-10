import { Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { Clock, Monitor, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { courseAccessQuery, courseAction } from '@/lib/course-access';
import { enrollmentOpen } from '@/lib/enrollment-contact';
import { EnrollContacts } from './EnrollContacts';

type Course = { id: string; slug: string; price_mmk: number | null; price_approved: boolean; access_days: number | null };
const features = [[Clock, 'မှတ်တမ်းတင်ထားသော ဗီဒီယိုသင်ခန်းစာများ'], [Monitor, 'ကိုယ်ပိုင်အချိန်ဖြင့် လေ့လာနိုင်သည်'], [ShieldCheck, 'အကောင့်ဝင်ပြီး ကြည့်ရှုရန်']] as const;
const day = (iso: string) => new Date(iso).toLocaleDateString();

const frame = 'border-t py-6 lg:border-l lg:border-t-0 lg:pl-8';
export function CourseAccessPanel({ course, settings, className = frame }: { course: Course; settings: { key: string; value: string; published: boolean }[]; className?: string }) {
  const { user } = useAuth();
  const access = useQuery({ ...courseAccessQuery(user?.id ?? '', course.id), enabled: !!user });
  const action = courseAction({ signedIn: !!user, ready: enrollmentOpen(course), access: user ? access.data : undefined, failed: !!user && access.isError });
  const list = <ul className="mt-7 space-y-5 text-sm">{features.map(([Icon, label]) => <li key={label} className="flex items-center gap-3"><Icon className="size-4" />{label}</li>)}</ul>;
  if (action.kind === 'learn') return <aside lang="my" className={className} aria-label="သင်တန်းကြည့်ခွင့်">
    <p className="text-sm text-muted-foreground">သင်တန်းကြည့်ခွင့်</p>
    <p className="mt-3 text-2xl font-semibold">အသုံးပြုခွင့်ရှိသည်</p>
    <p className="mt-2 text-sm text-muted-foreground">ဝင်ကြည့်ခွင့်ကုန်ဆုံးမည့်နေ့ {day(action.expiresAt)}</p>
    <Button asChild className="mt-5 min-h-12 w-full"><Link to="/learn/$slug" params={{ slug: course.slug }}>ဆက်လက်လေ့လာရန်</Link></Button>
    <Button asChild variant="outline" className="mt-3 w-full"><Link to="/my-courses">ကျွန်ုပ်၏သင်တန်းများ</Link></Button>
    {list}
  </aside>;
  const signedIn = action.kind === 'checking' || action.signedIn; const open = enrollmentOpen(course);
  return <aside lang="my" className={className} aria-label="သင်တန်းကြည့်ခွင့်">
    <p className="text-sm text-muted-foreground">သင်တန်းကြည့်ခွင့်</p>
    <p className="mt-3 text-2xl font-semibold">{open ? `${course.price_mmk!.toLocaleString('en')} MMK` : 'သင်တန်းအပ်နှံမှု မဖွင့်သေးပါ'}</p>
    {open && <p className="mt-2 text-sm text-muted-foreground">{course.access_days} ရက် ဝင်ကြည့်ခွင့်</p>}
    {action.kind === 'purchase' && action.note !== 'none' && <p role="status" className="mt-4 rounded-md border bg-surface p-3 text-sm">
      {action.note === 'ended' ? `ဤသင်တန်းကို ဝင်ကြည့်ခွင့် ကုန်ဆုံးပါပြီ${action.endedAt ? ` (${day(action.endedAt)})` : ''}။` : action.note === 'inactive' ? 'ဤသင်တန်းကို ဝင်ကြည့်ခွင့် ရပ်ဆိုင်းထားပါသည်။' : 'ဝင်ကြည့်ခွင့်ကို ယခု အတည်မပြုနိုင်သေးပါ။'}{' '}
      {action.note === 'unconfirmed' ? <>သင်တန်းအပ်ပြီးသားလား။ <Link to="/my-courses" className="underline underline-offset-4">ကျွန်ုပ်၏သင်တန်းများ</Link> ကို ကြည့်ပါ။</> : 'ပြန်လည်အပ်နှံရန် အောက်တွင် ဆက်သွယ်ပါ။'}
    </p>}
    {action.kind === 'checking' ? <Button disabled aria-busy className="mt-5 w-full">ဝင်ကြည့်ခွင့် စစ်ဆေးနေသည်…</Button>
      : open ? <><EnrollContacts settings={settings} className="mt-5" /><p className="mt-3 text-sm text-muted-foreground">{signedIn ? <>ငွေပေးချေပြီးပါက သင့်အကောင့်အီးမေးလ်{user?.email ? <> <span className="break-all font-medium text-foreground">{user.email}</span></> : null} ကို ပို့ပါ။ ထိုအီးမေးလ်အတွက် သင်တန်းဖွင့်ပေးပါမည်။</> : <>Messenger သို့မဟုတ် Viber မှ ငွေပေးချေပြီး သုံးမည့် အီးမေးလ်ကို ပို့ပါ။ <Link to="/auth" className="underline underline-offset-4">အကောင့်ဝင်ရန် သို့မဟုတ် ဖွင့်ရန်</Link>။</>}</p></>
      : null}
    {list}
  </aside>;
}
