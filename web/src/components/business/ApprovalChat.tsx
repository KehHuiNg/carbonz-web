import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bot, Check, MessageSquareText } from "lucide-react";
import { Button, Card } from "@/components/brand";
import { cn } from "@/lib/utils";

type Approval = "Approve once" | "Always allow" | "Deny";

const replies: Record<Approval, string> = {
  "Approve once": "Approved once. Codex can call api.stripe.com for this task.",
  "Always allow": "Always allowed. api.stripe.com was added to the company allowlist.",
  Deny: "Denied. Codex was blocked and Priya can see why.",
};

export function ApprovalChat() {
  const [reply, setReply] = useState<Approval | null>(null);
  const reducedMotion = useReducedMotion();

  return (
    <Card className="p-5 md:p-6">
      <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
        <div className="flex items-center gap-3"><MessageSquareText aria-hidden="true" /><span className="text-title">IT approvals</span></div>
        <span className="rounded-pill border border-line-strong px-3 py-1 text-caption">In Slack or Teams</span>
      </div>
      <div className="mt-5 flex gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-8 border border-ink bg-ground" aria-hidden="true"><Bot /></span>
        <div className="min-w-0 flex-1">
          <p className="text-label">CarbonZ <span className="font-normal text-ink-muted">now</span></p>
          <div className="mt-2 rounded-8 rounded-tl-none border border-ink bg-ground p-4">
            <p className="text-body">Codex on Priya's laptop wants to call <span className="font-mono text-code">api.stripe.com</span>, which isn't on the list.</p>
            <p className="mt-2 text-body-s text-ink-muted">Task: update billing tests.</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Approval response">
            {(Object.keys(replies) as Approval[]).map((action) => (
              <Button key={action} variant={action === "Approve once" ? "blue" : action === "Always allow" ? "secondary" : "ghost"} onClick={() => setReply(action)} className={cn(reply === action && action !== "Always allow" && "border-ink bg-mint text-on-mint")} aria-pressed={reply === action}>
                {action}
              </Button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            {reply && (
              <motion.div key={reply} initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} {...(reducedMotion ? {} : { exit: { opacity: 0, y: -4 } })} className="mt-5 border-l border-mint-ink pl-4" role="status">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-ink bg-mint text-on-mint"><Check className="size-4" aria-hidden="true" /></span>
                  <div><p className="text-label">You replied</p><p className="mt-1 text-body-s">{replies[reply]}</p></div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Card>
  );
}
