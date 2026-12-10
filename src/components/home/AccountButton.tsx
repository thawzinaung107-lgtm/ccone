import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";

export function AccountButton() {
  const { user } = useAuth();
  const [busy, setBusy] = useState(false);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  async function handleAccount() {
    if (busy) return;
    setBusy(true);
    try {
      if (user) {
        const { supabase } = await import('@/integrations/supabase/client');
        await queryClient.cancelQueries();
        queryClient.clear();
        const { error } = await supabase.auth.signOut();
        if (error) throw new Error("Sign-out failed. Try again.");
        toast("အကောင့်ထွက်ပြီးပါပြီ", { description: "သင့်အကောင့်မှ ထွက်ပြီးပါပြီ။" });
        await navigate({ to: "/auth", replace: true });
      } else {
        await navigate({ to: "/auth" });
      }
    } catch (error) {
      toast("အကောင့်လုပ်ဆောင်ချက် မအောင်မြင်ပါ", {
        description: error instanceof Error ? error.message : "Try again.",
      });
    } finally {
      setBusy(false);
    }
  }

  if (user) return (
    <div className="flex shrink-0 items-center gap-2">
      <Button asChild className="h-auto rounded-[10px] p-3"><Link to="/dashboard">ကျွန်ုပ်၏သင်တန်းများ</Link></Button>
      <Button type="button" variant="outline" onClick={handleAccount} disabled={busy} className="h-auto rounded-[10px] p-3">{busy ? "ခဏစောင့်ပါ…" : "အကောင့်ထွက်ရန်"}</Button>
    </div>
  );
  return (
    <Button asChild
      className="h-auto w-[147px] shrink-0 rounded-[10px] border border-ink bg-ink p-3 text-sm font-normal leading-[21px] text-primary-foreground hover:bg-ink"
    >
      <Link to="/auth">အကောင့်ဝင်ရန်</Link>
    </Button>
  );
}
