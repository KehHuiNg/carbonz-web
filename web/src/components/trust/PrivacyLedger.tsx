import { useState } from "react";
import { Button } from "@/components/brand";
import { cn } from "@/lib/utils";

const requests = [
  ["14:02:11", "CarbonZ cloud (EU)", "Key fingerprint: ghp_••••3f9a"],
  ["14:02:12", "CarbonZ cloud (EU)", "Agent name: Claude Code"],
  ["14:02:13", "CarbonZ cloud (EU)", "Blocked action: read ~/.ssh/id_rsa"],
  ["14:02:14", "CarbonZ cloud (EU)", "Device health: reporting"],
];

export function PrivacyLedger() {
  const [keysOnly, setKeysOnly] = useState(false);
  const rows = keysOnly ? [] : requests;

  return (
    <div className="overflow-hidden rounded-14 border border-ink bg-terminal text-terminal-ink shadow-card">
      <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-line-strong" /><span className="size-2.5 rounded-full bg-line-strong" /><span className="size-2.5 rounded-full bg-line-strong" />
        <span className="ml-2 text-code-s">Preview of the in-app ledger</span>
      </div>
      <div className="p-4 md:p-5">
        <Button variant="ghost" onClick={() => setKeysOnly((current) => !current)} aria-pressed={keysOnly} className={cn("border-line-strong text-terminal-ink hover:bg-blue-soft hover:text-blue-ink", keysOnly && "border-blue-soft bg-blue-soft text-blue-ink")}>
          Show only things that mention my keys
        </Button>
        <div className="mt-5 overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable privacy ledger">
          <table className="w-full min-w-[640px] border-collapse text-left font-mono text-code-s">
            <thead><tr className="border-b border-line-strong text-mint-ink-dark"><th className="px-3 py-2 font-normal">Time</th><th className="px-3 py-2 font-normal">Destination</th><th className="px-3 py-2 font-normal">Payload</th></tr></thead>
            <tbody>
              {rows.map((row) => <tr key={row[0]} className="border-b border-line"><td className="px-3 py-3">{row[0]}</td><td className="px-3 py-3">{row[1]}</td><td className="px-3 py-3">{row[2]}</td></tr>)}
            </tbody>
          </table>
          {rows.length === 0 && <p className="px-3 py-6 text-center text-code" role="status">0 rows. Always zero. Key values never leave your computer.</p>}
        </div>
        {rows.length > 0 && <p className="mt-4 text-code-s text-terminal-ink/70">4 requests shown. No key values in any payload.</p>}
      </div>
    </div>
  );
}
