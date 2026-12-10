// Pure validation and copy helpers for email/password sign-in.
export const PASSWORD_MIN = 10;
export const RESEND_COOLDOWN_SECONDS = 60;

export function normalizeEmail(value: string): string { return value.trim().toLowerCase(); }

export function emailError(value: string): string | null {
  const v = normalizeEmail(value);
  if (!v) return 'Enter your email.';
  if (v.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter a valid email address.';
  return null;
}

export function passwordError(value: string): string | null {
  if (value.length < PASSWORD_MIN) return `Enter at least ${PASSWORD_MIN} characters for your password.`;
  if (value.length > 72) return 'Use no more than 72 characters for your password.';
  if (!/[A-Za-z]/.test(value) || !/\d/.test(value)) return 'Include a letter and a number in your password.';
  return null;
}

export function confirmError(password: string, confirm: string): string | null {
  return password === confirm ? null : 'Passwords do not match. Try again.';
}

/** Hosted OTP length is configurable from 6 to 8 digits. */
export function otpError(value: string): string | null {
  return /^\d{6,8}$/.test(value.trim()) ? null : 'Enter the 6–8 digit code from your email.';
}

type AuthErr = { code?: string | undefined; message?: string | undefined; status?: number | undefined } | null | undefined;

/** Maps provider errors to neutral copy that does not reveal whether an account exists. */
export function friendlyAuthError(error: AuthErr, action: 'signin' | 'signup' | 'verify' | 'resend' | 'reset' | 'update'): string {
  const code = error?.code ?? '';
  if (code === 'over_email_send_rate_limit' || code === 'over_request_rate_limit' || error?.status === 429) return 'Too many attempts. Wait a minute and try again.';
  if (code === 'email_provider_disabled' || code === 'signup_disabled') return 'Sign-in is unavailable right now. Contact us through our Page or Viber.';
  if (code === 'user_already_exists' || code === 'email_exists') return 'This email may already have an account. Try Sign in or Forgot password.';
  if (/network|fetch|connection/i.test(error?.message ?? '')) return 'Check your connection and try again.';
  if (action === 'signin') return code === 'email_not_confirmed' ? 'Verify your email with the code we sent. You can request a new code.' : 'Incorrect email or password. Try again or choose Forgot password.';
  if (action === 'verify') return code === 'otp_expired' ? 'The code is incorrect or expired. Request a new code.' : 'Use the code in your latest email, or request a new one.';
  if (action === 'update') return code === 'same_password' ? 'Choose a password different from your old one.' : code === 'weak_password' ? 'Choose a longer password with a letter and a number.' : 'This link may have expired. Request a new one through Forgot password.';
  if (code === 'weak_password') return 'Choose a longer password with a letter and a number.';
  return 'Something went wrong. Check your connection and try again.';
}

/** Recovery links return errors in the URL hash or query (e.g. otp_expired). */
export function recoveryLinkError(href: string): string | null {
  try {
    const url = new URL(href);
    const params = new URLSearchParams(url.hash.replace(/^#/, ''));
    const code = params.get('error_code') ?? url.searchParams.get('error_code');
    const err = params.get('error') ?? url.searchParams.get('error');
    if (!code && !err) return null;
    return code === 'otp_expired' ? 'This link has expired. Request a new link.' : 'This link cannot be used. Request a new link.';
  } catch { return null; }
}
