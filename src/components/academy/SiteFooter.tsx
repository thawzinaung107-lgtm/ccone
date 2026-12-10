import { Link } from '@tanstack/react-router';
import { COMPANY } from '@/lib/company-info';
export function SiteFooter({className=''}:{className?:string}){
  return <footer lang="my" className={`border-t py-6 text-sm text-muted-foreground ${className}`}>
    <div className="flex flex-wrap gap-x-6 gap-y-2"><span className="font-medium text-foreground">COLLIN AI MARKETING ACADEMY</span><Link to="/faq">မေးလေ့ရှိသော မေးခွန်းများ</Link><Link to="/about">အကြောင်း</Link><Link to="/how-it-works">သင်တန်းအပ်နည်း</Link><Link to="/terms">အသုံးပြုမှု စည်းမျဉ်းများ</Link><Link to="/privacy">ကိုယ်ရေးအချက်အလက် မူဝါဒ</Link></div>
    <div className="mt-4 space-y-1 text-[13px]"><p><a className="underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p><p>{COMPANY.address}</p><p>{COMPANY.copyright}</p></div>
  </footer>;
}
