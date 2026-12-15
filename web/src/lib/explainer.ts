export const EXPLAINER_DURATION_MS = 45_000;

export interface ExplainerScene {
  start: number;
  end: number;
  shortTitle: string;
  caption: string;
}

export const EXPLAINER_SCENES: ExplainerScene[] = [
  { start: 0, end: 6_000, shortTitle: "Agents at work", caption: "AI agents are brilliant. They write code, run commands and ship." },
  { start: 6_000, end: 12_000, shortTitle: "A trick in the README", caption: "But they read everything, and some things are written to trick them." },
  { start: 12_000, end: 19_000, shortTitle: "Checked before it runs", caption: "CarbonZ checks every move before it happens." },
  { start: 19_000, end: 26_000, shortTitle: "Only a stand-in", caption: "Your agents never hold your real keys. Just a stand-in that's useless anywhere else." },
  { start: 26_000, end: 32_000, shortTitle: "A trap phones home", caption: "Fake keys catch anyone who takes one, from anywhere." },
  { start: 32_000, end: 39_000, shortTitle: "One company policy", caption: "For IT teams: every agent in the company, one set of rules." },
  { start: 39_000, end: 45_000, shortTitle: "Never rogue", caption: "Powerful AI agents. Never rogue." },
];

export function getExplainerScene(elapsed: number) {
  const time = Math.max(0, Math.min(EXPLAINER_DURATION_MS, elapsed));
  const index = EXPLAINER_SCENES.findIndex((scene) => time >= scene.start && time < scene.end);
  return index === -1 ? EXPLAINER_SCENES.length - 1 : index;
}

export function getExplainerProgress(elapsed: number, sceneIndex: number) {
  const scene = EXPLAINER_SCENES[sceneIndex];
  if (!scene) return 0;
  return Math.max(0, Math.min(1, (elapsed - scene.start) / (scene.end - scene.start)));
}

export function formatPlayerTime(elapsed: number) {
  const seconds = Math.floor(Math.max(0, elapsed) / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
