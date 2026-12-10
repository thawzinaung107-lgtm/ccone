import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { PageShell } from '@/components/academy/PageShell';
import { academyQuery, prefetchAcademy } from '@/lib/public-academy-query';
import { ProgressivePublicData, PublicPagePending } from '@/components/academy/PublicLoading';
import { pageHead } from '@/lib/metadata';
import { AUDIENCE, COMPANY, INSTRUCTOR } from '@/lib/company-info';
export const Route=createFileRoute('/about')({loader:({context})=>{prefetchAcademy(context.queryClient);},pendingComponent:PublicPagePending,pendingMs:0,head:()=>pageHead('အကြောင်း','Collin AI Marketing Academy နှင့် သင်ကြားပေးသူအကြောင်း။','/about'),component:About});
function AboutIntroduction(){const {data}=useSuspenseQuery(academyQuery);return <p className="mt-6 whitespace-pre-wrap leading-7 text-muted-foreground">{data.settings.find(s=>s.key==='about')?.value||'AI Marketing Strategy နှင့် AI Content Creation ကို မှတ်တမ်းတင်ထားသော သင်ခန်းစာများဖြင့် ကိုယ်ပိုင်အချိန်အလိုက် လေ့လာနိုင်ပါသည်။'}</p>;}
function About(){return <PageShell><div lang="my" className="max-w-4xl">
<h1 className="text-3xl font-semibold">Collin AI Marketing Academy</h1>
<ProgressivePublicData fallback={<div role="status" aria-label="Loading academy introduction" className="mt-6 space-y-3"><div className="h-5 w-full bg-surface"/><div className="h-5 w-3/4 bg-surface"/></div>}><AboutIntroduction/></ProgressivePublicData>
<h2 className="mt-12 text-xl font-semibold">သင်ကြားပေးသူ</h2>
<div className="mt-6">
<div className="order-2 md:order-1"><p className="font-medium">{INSTRUCTOR.name}</p><p className="text-sm text-muted-foreground">{INSTRUCTOR.role}</p>
<p className="mt-4 leading-7 text-muted-foreground">{INSTRUCTOR.bio}</p>
<p className="mt-6 text-sm font-semibold tracking-widest">{INSTRUCTOR.philosophy}</p>
<p className="mt-2 leading-7 text-muted-foreground">{INSTRUCTOR.mission}</p></div>

</div>
<h2 className="mt-12 text-xl font-semibold">ဤသင်တန်းများသည် ဘယ်သူတွေအတွက်လဲ</h2>
<ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">{AUDIENCE.map(a=><li key={a}>{a}</li>)}</ul>
<p className="mt-12 text-sm text-muted-foreground">Collin AI Marketing Academy ကို {COMPANY.name} ({COMPANY.brand}) က စီမံလုပ်ကိုင်ပါသည်။</p>
</div></PageShell>;}
