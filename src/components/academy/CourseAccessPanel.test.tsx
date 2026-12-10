import { render, screen } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
const m=vi.hoisted(()=>({user:null as null|{id:string;email?:string},query:{data:undefined as unknown,isError:false},seen:[] as unknown[]}));
vi.mock('@tanstack/react-router',()=>({Link:({children,to,params}:any)=><a href={String(to).replace('$slug',params?.slug??'')}>{children}</a>}));
vi.mock('@tanstack/react-query',()=>({useQuery:(o:unknown)=>{m.seen.push(o);return m.query;},queryOptions:(v:unknown)=>v}));
vi.mock('@/hooks/use-auth',()=>({useAuth:()=>({user:m.user,loading:false})}));
import { CourseAccessPanel } from './CourseAccessPanel';
const course={id:'course-1',slug:'ai-marketing-strategy',price_mmk:75000,price_approved:true,access_days:30};
const contacts=[{key:'contact_messenger_url',value:'https://m.me/examplepage',published:true},{key:'contact_viber',value:'09 123 456 789',published:true}];
const show=(c=course,settings=contacts)=>render(<CourseAccessPanel course={c} settings={settings}/>);
const noPayment=()=>{expect(screen.queryByText('Continue to payment')).toBeNull();expect(screen.queryByText(/redeem/i)).toBeNull();};
beforeEach(()=>{m.user=null;m.query={data:undefined,isError:false};m.seen.length=0;});
it('signed-out visitor sees price, access days and Messenger/Viber enrollment, with no payment or redeem action and no access check',()=>{
  show();expect(screen.getByText('75,000 MMK')).toBeTruthy();expect(screen.getByText('30 ရက် ဝင်ကြည့်ခွင့်')).toBeTruthy();
  expect(screen.getByRole('link',{name:'Messenger မှ သင်တန်းအပ်ရန်'}).getAttribute('href')).toBe('https://m.me/examplepage');
  expect(screen.getByRole('link',{name:/Viber မှ သင်တန်းအပ်ရန်/}).getAttribute('href')).toBe('viber://chat?number=%2B959123456789');
  expect(screen.getByRole('link',{name:'အကောင့်ဝင်ရန် သို့မဟုတ် ဖွင့်ရန်'}).getAttribute('href')).toBe('/auth');noPayment();expect((m.seen[0] as {enabled:boolean}).enabled).toBe(false);
});
it('active student sees Continue learning and expiry, with no price, contact or payment action',()=>{
  m.user={id:'qa-a'};m.query={data:{state:'active',expiresAt:'2027-01-03T04:49:06Z'},isError:false};show();
  expect(screen.getByRole('link',{name:'ဆက်လက်လေ့လာရန်'}).getAttribute('href')).toBe('/learn/ai-marketing-strategy');
  expect(screen.getByText(/^ဝင်ကြည့်ခွင့်ကုန်ဆုံးမည့်နေ့ /)).toBeTruthy();
  expect(screen.queryByText('75,000 MMK')).toBeNull();expect(screen.queryByText(/သင်တန်းအပ်ရန်/)).toBeNull();noPayment();
  expect(m.seen[0]).toMatchObject({queryKey:['course-access','qa-a','course-1'],enabled:true});
});
it('signed-in student without access is asked to contact us and send their account email',()=>{
  m.user={id:'qa-b',email:'b@example.test'};m.query={data:{state:'none',expiresAt:null},isError:false};show();
  expect(screen.getByRole('link',{name:'Messenger မှ သင်တန်းအပ်ရန်'})).toBeTruthy();expect(screen.getByText('b@example.test')).toBeTruthy();
  expect(screen.queryByRole('status')).toBeNull();expect(screen.queryByText('ဆက်လက်လေ့လာရန်')).toBeNull();noPayment();
});
it.each([[{state:'expired',expiresAt:'2026-11-01T00:00:00Z'},/ကုန်ဆုံးပါပြီ/],[{state:'revoked',expiresAt:null},/ရပ်ဆိုင်းထားပါသည်/]])('expired or revoked student is told plainly and can contact us again',(data,text)=>{
  m.user={id:'qa-b'};m.query={data,isError:false};show();
  expect(screen.getByRole('status').textContent).toMatch(text);expect(screen.getByRole('link',{name:'Messenger မှ သင်တန်းအပ်ရန်'})).toBeTruthy();expect(screen.queryByText('ဆက်လက်လေ့လာရန်')).toBeNull();
});
it('while the server check is pending neither enrollment contact nor learning is offered',()=>{
  m.user={id:'qa-a'};show();
  expect(screen.getByRole('button',{name:'ဝင်ကြည့်ခွင့် စစ်ဆေးနေသည်…'}).hasAttribute('disabled')).toBe(true);
  expect(screen.queryByText(/သင်တန်းအပ်ရန်/)).toBeNull();expect(screen.queryByText('ဆက်လက်လေ့လာရန်')).toBeNull();
});
it('a failed check never shows learning and points to My courses',()=>{
  m.user={id:'qa-a'};m.query={data:undefined,isError:true};show();
  expect(screen.getByRole('status').textContent).toMatch(/အတည်မပြုနိုင်သေးပါ/);expect(screen.getByRole('link',{name:'ကျွန်ုပ်၏သင်တန်းများ'})).toBeTruthy();expect(screen.queryByText('ဆက်လက်လေ့လာရန်')).toBeNull();
});
it('unapproved or unpriced course shows no price and no enrollment contact',()=>{
  show({...course,price_approved:false});expect(screen.getByText('သင်တန်းအပ်နှံမှု မဖွင့်သေးပါ')).toBeTruthy();expect(screen.queryByText('75,000 MMK')).toBeNull();expect(screen.queryByText(/သင်တန်းအပ်ရန်/)).toBeNull();
});
it('until contacts are published the support email is offered instead of an invented link',()=>{
  show(course,[]);expect(screen.getByRole('link',{name:'သင်တန်းအပ်ရန် ဆက်သွယ်ပါ'}).getAttribute('href')).toBe('mailto:cc@myanants.com');expect(screen.queryByRole('link',{name:/Messenger|Viber/})).toBeNull();
});
