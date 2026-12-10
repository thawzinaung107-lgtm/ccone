import { createFileRoute } from '@tanstack/react-router';
import { PageShell } from '@/components/academy/PageShell';
import { pageHead } from '@/lib/metadata';
import { COMPANY } from '@/lib/company-info';

export const Route = createFileRoute('/privacy')({
  head: () => pageHead('ကိုယ်ရေးအချက်အလက် မူဝါဒ', 'Collin AI Marketing Academy က သင့်အချက်အလက်ကို မည်သို့ အသုံးပြုပြီး ကာကွယ်ထားသည်။', '/privacy'),
  component: Privacy,
});

const items = [
  ['စုဆောင်းထားသော အချက်အလက်များ', 'သင့်အကောင့်အီးမေးလ်နှင့် အမည်၊ ယခင်တင်ထားသော ငွေလွှဲပြေစာများ၊ သင်တန်းလေ့လာမှု တိုးတက်မှုနှင့် ယခင်မှတ်ပုံတင်ထားသော device မှတ်တမ်းများ။'],
  ['အသုံးပြုရသည့် ရည်ရွယ်ချက်', 'ငွေပေးချေမှုကို အတည်ပြုရန်၊ သင်တန်းဝင်ကြည့်ခွင့် ပေးရန်၊ အကောင့်ကို ကာကွယ်ရန်နှင့် အကူအညီပေးရန် ဖြစ်သည်။'],
  ['အချက်အလက် မျှဝေခြင်း', 'ဤဝန်ဆောင်မှုကို လည်ပတ်ရန် လိုအပ်သော ဝန်ဆောင်မှုပေးသူများမှလွဲ၍ သင့်ကိုယ်ရေးအချက်အလက်ကို အခြားသူများထံ ရောင်းချခြင်း သို့မဟုတ် မျှဝေခြင်း မပြုပါ။'],
  ['လုံခြုံရေး', 'ပြေစာများကို သီးသန့်သိမ်းဆည်းထားပြီး သင်တန်းဗီဒီယိုများကို အချိန်ကန့်သတ်ထားသော လုံခြုံသည့် link များဖြင့် ပေးပို့သည်။'],
] as const;

function Privacy() {
  return <PageShell><div lang="my" className="max-w-3xl">
    <h1 className="text-3xl font-semibold">ကိုယ်ရေးအချက်အလက် မူဝါဒ</h1>
    {items.map(([heading, body], index) => <section key={heading} className="mt-8"><h2 className="font-semibold">{index + 1}. {heading}</h2><p className="mt-2 leading-7 text-muted-foreground">{body}</p></section>)}
    <p className="mt-10 text-sm text-muted-foreground">ဆက်သွယ်ရန်: <a className="underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
  </div></PageShell>;
}
