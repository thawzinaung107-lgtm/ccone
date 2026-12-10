import { createFileRoute } from '@tanstack/react-router';
import { PageShell } from '@/components/academy/PageShell';
import { pageHead } from '@/lib/metadata';
import { COMPANY } from '@/lib/company-info';

export const Route = createFileRoute('/terms')({
  head: () => pageHead('အသုံးပြုမှု စည်းမျဉ်းများ', 'Collin AI Marketing Academy သင်တန်းများ၏ အသုံးပြုမှု စည်းမျဉ်းများ။', '/terms'),
  component: Terms,
});

const items = [
  ['ဒစ်ဂျစ်တယ်သင်တန်းများ', 'သင်တန်းများသည် မှတ်တမ်းတင်ထားသော ဒစ်ဂျစ်တယ်သင်ခန်းစာများ ဖြစ်သည်။ Facebook Page သို့မဟုတ် Viber မှ ငွေပေးချေမှုကို အတည်ပြုပြီးနောက် သင့်အကောင့်အီးမေးလ်အတွက် သင်တန်းတစ်ခုချင်းစီတွင် ဖော်ပြထားသော ကာလအတိုင်း ဝင်ကြည့်ခွင့်ဖွင့်ပေးပါမည်။'],
  ['သင့်အကောင့်', 'အကောင့်တစ်ခုကို သင်ယူသူတစ်ဦးသာ အသုံးပြုရန် ဖြစ်သည်။ အကောင့် သို့မဟုတ် ကုဒ်များကို အခြားသူနှင့် မျှဝေပါနှင့်။'],
  ['ဉာဏပစ္စည်းဆိုင်ရာ မူပိုင်ခွင့်', `ဗီဒီယိုနှင့် သင်ခန်းစာပစ္စည်းအားလုံးသည် ${COMPANY.name} ပိုင်ဖြစ်သည်။ သင်ခန်းစာများကို မှတ်တမ်းတင်ခြင်း၊ ဒေါင်းလုဒ်လုပ်ခြင်း၊ ကူးယူခြင်း သို့မဟုတ် ပြန်လည်ဖြန့်ဝေခြင်း မပြုရ။`],
  ['ပြောင်းလဲမှုများ', 'သင်တန်းအကြောင်းအရာနှင့် ဤစည်းမျဉ်းများကို ပြင်ဆင်နိုင်ပါသည်။ အရေးပါသော ပြောင်းလဲမှုများကို ဤစာမျက်နှာတွင် ဖော်ပြပါမည်။'],
] as const;

function Terms() {
  return <PageShell><div lang="my" className="max-w-3xl">
    <h1 className="text-3xl font-semibold">အသုံးပြုမှု စည်းမျဉ်းများ</h1>
    {items.map(([heading, body], index) => <section key={heading} className="mt-8"><h2 className="font-semibold">{index + 1}. {heading}</h2><p className="mt-2 leading-7 text-muted-foreground">{body}</p></section>)}
    <p className="mt-10 text-sm text-muted-foreground">မေးမြန်းရန်: <a className="underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
  </div></PageShell>;
}
