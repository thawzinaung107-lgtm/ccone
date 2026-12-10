import {Link} from '@tanstack/react-router';
export function GuideHelpLink({flow}:{flow:'account'|'payment'|'password'}) {
 return <Link to="/how-it-works" hash={`guide-${flow}`} className="my-4 inline-flex min-h-11 items-center text-sm underline underline-offset-4">View step-by-step guide →</Link>;
}