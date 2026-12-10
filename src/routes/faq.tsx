import { createFileRoute } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { PageShell } from '@/components/academy/PageShell';
import { academyQuery, prefetchAcademy } from '@/lib/public-academy-query';
import { pageHead } from '@/lib/metadata';

export const Route = createFileRoute('/faq')({
  loader: ({ context }) => { prefetchAcademy(context.queryClient); },
  head: () => pageHead('မေးလေ့ရှိသော မေးခွန်းများ', 'ငွေပေးချေခြင်း၊ အကောင့်ဝင်ခြင်းနှင့် သင်တန်းကြည့်ခြင်းအကြောင်း မေးခွန်းများ။', '/faq'),
  component: Faq,
});

const questions = [
  ['အကောင့်ကို ဘယ်လိုဝင်ရမလဲ။', 'အီးမေးလ်နှင့် စကားဝှက်ဖြင့် အကောင့်ဖွင့်ပြီး အီးမေးလ်သို့ ပို့ထားသော ကုဒ်ဖြင့် အတည်ပြုပါ။ ယခင်က Google ဖြင့် ဝင်ခဲ့ပါက တူညီသော အီးမေးလ်ကို သုံးပြီး “Forgot password” မှ စကားဝှက် သတ်မှတ်ပါ။'],
  ['သင်တန်းကြေးကို ဘယ်လိုပေးရမလဲ။', 'Facebook Page သို့မဟုတ် Viber မှ ဆက်သွယ်ပြီး ငွေပေးချေပါ။ ထို့နောက် Academy အကောင့်အတွက် အသုံးပြုမည့် အီးမေးလ်ကို ထိုစကားဝိုင်းထဲမှာပဲ ပို့ပါ။ ဤ website ပေါ်တွင် ငွေပေးချေခြင်း မရှိပါ။'],
  ['သင်တန်းကို ဘယ်လိုစကြည့်ရမလဲ။', 'ငွေပေးချေမှုကို အတည်ပြုပြီးလျှင် သင့်အီးမေးလ်အတွက် သင်တန်းဖွင့်ပေးပါမည်။ ထိုအီးမေးလ်ဖြင့် အကောင့်ဝင်ပြီး “My courses” ကို ဖွင့်ပါ။'],
  ['နည်းပညာ ကျွမ်းကျင်ဖို့ လိုသလား။', 'မလိုပါ။ သင်ခန်းစာများကို အဆင့်လိုက် သင်ကြားထားပြီး coding အတွေ့အကြုံ မလိုပါ။'],
  ['သင်တန်းကို ဘယ်လောက်ကြာ ဝင်ကြည့်နိုင်မလဲ။', 'သင်တန်းတစ်ခုချင်းစီ၏ ဈေးနှုန်းနှင့် ဝင်ကြည့်ခွင့်ကာလကို သက်ဆိုင်ရာ သင်တန်းစာမျက်နှာတွင် ဖော်ပြထားပါသည်။'],
] as const;

function Faq() {
  const { data } = useQuery(academyQuery);
  const email = data?.settings.find(s => s.key === 'support_email')?.value || 'cc@myanants.com';
  return <PageShell><div lang="my">
    <h1 className="text-3xl font-semibold">မေးလေ့ရှိသော မေးခွန်းများနှင့် ဆက်သွယ်ရန်</h1>
    <div className="mt-8 max-w-3xl">
      {questions.map(([question, answer]) => <details key={question} className="border-b py-5">
        <summary className="cursor-pointer font-medium">{question}</summary>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">{answer}</p>
      </details>)}
      {data?.settings.find(s => s.key === 'faq')?.value && <p className="mt-8 whitespace-pre-wrap text-sm text-muted-foreground">{data.settings.find(s => s.key === 'faq')?.value}</p>}
      <h2 className="mt-10 text-xl font-semibold">ဆက်သွယ်ရန်</h2>
      {email ? <a href={`mailto:${email}`} className="mt-3 block text-sm underline">{email}</a> : <p className="mt-3 text-sm text-muted-foreground">သင်တန်းအပ်နှံမှု မဖွင့်မီ ဆက်သွယ်ရန်အချက်အလက်ကို ဖော်ပြပါမည်။</p>}
    </div>
  </div></PageShell>;
}
