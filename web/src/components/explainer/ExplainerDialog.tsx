import type { ReactElement } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ExplainerPlayer } from "./ExplainerPlayer";

export function ExplainerDialog({ trigger, defaultOpen = false }: { trigger: ReactElement; defaultOpen?: boolean }) {
  return (
    <Dialog defaultOpen={defaultOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-h-[95vh] w-[calc(100%-24px)] max-w-6xl overflow-y-auto border-0 bg-surface p-0 shadow-overlay [&>button]:right-3 [&>button]:top-3 [&>button]:z-20 [&>button]:flex [&>button]:size-11 [&>button]:items-center [&>button]:justify-center [&>button]:rounded-full [&>button]:border [&>button]:border-line [&>button]:bg-surface [&>button]:text-ink [&>button]:opacity-100">
        <DialogTitle className="sr-only">Build with AI. Keep your keys to yourself.</DialogTitle>
        <DialogDescription className="sr-only">A 25-second animated explanation of how CarbonZ stops Claude Code opening your saved keys.</DialogDescription>
        <ExplainerPlayer />
      </DialogContent>
    </Dialog>
  );
}
