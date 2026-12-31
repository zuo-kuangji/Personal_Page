import { a2aFlowMatching, type RelatedPaper } from "./publications";

// Newest first. `month` is "YYYY-MM"; it is shown as "Nov 2026" / "2026.11".
// Write each item in English (`text`) and Chinese (`textZh`).
export type NewsItem = {
  month: string;
  text: string;
  textZh: string;
  highlighted?: boolean;
  basedOn?: RelatedPaper;
  collaborator?: { name: string; href: string };
  links?: { label: "paper" | "project" | "code"; href: string }[];
};

export const news: NewsItem[] = [
  {
    month: "2026-12",
    text: "Gaze2Act was accepted to ICLR 2027.",
    textZh: "Gaze2Act 已被 ICLR 2027 录取。",
    highlighted: true,
  },
  {
    month: "2026-12",
    text: "Released Humanoid World, a sim-to-real benchmark for humanoid loco-manipulation.",
    textZh: "发布 Humanoid World，一个面向人形机器人移动操作的仿真到真机基准。",
    collaborator: { name: "Sharpa", href: "https://www.sharpa.com/" },
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2612.11498" },
      { label: "project", href: "https://humanoidworld.github.io/" },
    ],
  },
  {
    month: "2026-12",
    text: "Released SuperServo, which combines foundation-model planning with precise robot control.",
    textZh: "发布 SuperServo，将基础模型的规划与机器人的精确控制结合。",
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2612.28275" },
      { label: "project", href: "https://jiajindou.com/precise-control/" },
    ],
  },
  {
    month: "2026-11",
    text: "Released ODE Policy: robot learning via action dynamics, not actions.",
    textZh: "发布 ODE Policy：让机器人学习动作的动力学，而不是动作本身。",
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2611.01729" },
      { label: "project", href: "https://ntumars.github.io/ODE/" },
    ],
  },
  {
    month: "2026-10",
    text: "Released Δ Flow Matching for Robot Foundation Models.",
    textZh: "发布 Δ Flow Matching：从近期历史出发的机器人基础模型流匹配。",
    basedOn: a2aFlowMatching,
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2610.15794" },
      { label: "project", href: "https://zuo-kuangji.github.io/delta-flow/" },
    ],
  },
  {
    month: "2026-05",
    text: "Released Gaze2Act: gaze-conditioned VLA policies for interactive robot manipulation.",
    textZh: "发布 Gaze2Act：以人眼注视为条件的 VLA 策略，用于交互式机器人操作。",
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2605.30282" },
      { label: "project", href: "https://zuo-kuangji.github.io/Gaze2Act/" },
    ],
  },
];
