export const EXPLAINER_DURATION_MS = 25_000;

export interface ExplainerScene {
  start: number;
  end: number;
  shortTitle: string;
  caption: string;
}

export const EXPLAINER_SCENES: ExplainerScene[] = [
  { start: 0, end: 6_000, shortTitle: "AI at work", caption: "Your AI can write code, run commands and put your app online." },
  { start: 6_000, end: 12_000, shortTitle: "Hidden text in a file", caption: "It also reads what is in a project, and some text is written to mislead it." },
  { start: 12_000, end: 19_000, shortTitle: "Stopped before it runs", caption: "CarbonZ stops Claude Code opening the saved keys it has locked." },
  { start: 19_000, end: 25_000, shortTitle: "Keep your keys", caption: "Build with AI. Keep your keys to yourself." },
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
