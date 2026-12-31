import { profile } from "./profile";

// Author marks: * equal contribution, † corresponding author.
// "Kuangji Zuo" is bolded automatically wherever it appears.

export const venues = {
  ICLR: { name: "International Conference on Learning Representations (ICLR)", label: "ICLR", color: "iclr" },
  NeurIPS: { name: "Conference on Neural Information Processing Systems (NeurIPS)", label: "NeurIPS", color: "neurips" },
  CoRL: { name: "Conference on Robot Learning (CoRL)", label: "CoRL", color: "corl" },
  IROS: { name: "IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)", label: "IROS", color: "iros" },
  RSS: { name: "Robotics: Science and Systems (RSS)", label: "RSS", color: "rss" },
  arXiv: { name: "arXiv preprint", label: "Preprint", color: "preprint" },
  preprint: { name: "Preprint", label: "Preprint", color: "preprint" },
} as const;

export type Venue = keyof typeof venues;

type PublicationVenue = {
  venue: Venue;
  year: number;
};

export type RelatedPaper = PublicationVenue & {
  title: string;
  href: string;
};

export const a2aFlowMatching: RelatedPaper = {
  title: "Action-to-Action Flow Matching (A2A)",
  venue: "RSS",
  year: 2026,
  href: "https://roboticsproceedings.org/rss22/p209.html",
};

export function formatVenue({ venue, year }: PublicationVenue) {
  return `${venues[venue].name}, ${year}`;
}

export type Publication = PublicationVenue & {
  title: string;
  authors: string[];
  basedOn?: RelatedPaper;
  tags: string[];
  image: string;
  /** Project preview under public/videos/<clip>.mp4, with a matching JPEG poster. */
  clip?: string;
  links: { label: string; href: string }[];
};

const researchAreas: { title: string; papers: Publication[] }[] = [
  {
    title: "Humanoid Robotics",
    papers: [
      {
        title: "Humanoid World: A Comprehensive Benchmark for Humanoid Loco-Manipulation from Simulation to the Real World",
        authors: [
          "Kuangji Zuo*", "Jiaqi Bai*", "Zhuoyuan Yu*", "Wenqi Liang", "Chuhao Zhou", "Bofan Lyu",
          "Hengyu Dai", "Junpeng Zhang", "Tong Li", "Yiyan He", "Zhiqin Zhang", "Fengrui Huang",
          "Wenrui Hu", "Daoyuan Zhu", "Yuhang Zhang", "Yuman Gao", "Jindou Jia", "Jiahua Dong†",
          "Jianfei Yang†",
        ],
        venue: "arXiv",
        year: 2026,
        tags: ["Humanoid", "Loco-Manipulation", "Dexterous Manipulation", "Sim-to-Real"],
        image: "/images/humanoid-world-teaser.jpg",
        clip: "humanoid-world",
        links: [
          { label: "Paper", href: "https://arxiv.org/abs/2612.11498" },
          { label: "Project", href: "https://humanoidworld.github.io/" },
          { label: "Code", href: "https://github.com/NTUMARS/HumanoidWorld/" },
          { label: "Data", href: "https://huggingface.co/datasets/ntumars/HumanoidWorld" },
        ],
      },
      {
        title: "ADAPT: Analytical Disturbance-Aware Policy Training for Humanoid Locomotion",
        authors: [
          "Bofan Lyu*", "Jindou Jia*", "Kuangji Zuo", "Yanshuo Lu", "Shijia Han", "Gen Li",
          "Boyu Ma", "Jingliang Li", "Geng Li", "Jianfei Yang†",
        ],
        venue: "CoRL",
        year: 2026,
        tags: ["Humanoid", "RL", "Disturbance Estimation"],
        image: "/images/adapt-overview.jpg",
        clip: "adapt",
        links: [
          { label: "Paper", href: "https://arxiv.org/abs/2606.16542" },
          { label: "Project", href: "https://blyu413.github.io/adapt-locomotion/" },
          { label: "Code", href: "https://github.com/blyu413/ADAPT" },
        ],
      },
    ],
  },
  {
    title: "Robot Learning and Control",
    papers: [
      {
        title: "SuperServo: How Can Precise System 0 Empower System 2 for Robotics?",
        authors: [
          "Jindou Jia*†", "Tuo An*", "Kuangji Zuo*", "Zhuoyuan Yu*", "Jingliang Li",
          "Bofan Lyu", "Jiaqi Bai", "Jiahua Dong", "Jianfei Yang†",
        ],
        venue: "arXiv",
        year: 2026,
        tags: ["Robot-Use Agent", "Trajectory Planning", "Precise Control"],
        image: "/images/superservo-precision.jpg",
        clip: "superservo",
        links: [
          { label: "Paper", href: "https://arxiv.org/abs/2612.28275" },
          { label: "Project", href: "https://jiajindou.com/precise-control/" },
          { label: "Code", href: "https://github.com/JIAjindou/SuperServo" },
        ],
      },
      {
        title: "ODE Policy: Robot Learning via Action Dynamics, Not Actions",
        authors: [
          "Jindou Jia*", "Jingliang Li*", "Kuangji Zuo*", "Tuo An*", "Yuxuan Hu", "Mengfei Zhao",
          "Bofan Lyu", "Jiaqi Bai", "Daoyuan Zhu", "Hengyu Dai", "Junpeng Zhang", "Jianfei Yang†",
        ],
        venue: "arXiv",
        year: 2026,
        tags: ["Neural ODE", "VLA", "WAM", "RL", "Humanoid"],
        image: "/images/ode-policy-teaser.jpg",
        clip: "ode-policy",
        links: [
          { label: "Paper", href: "https://arxiv.org/abs/2611.01729" },
          { label: "Project", href: "https://ntumars.github.io/ODE/" },
          { label: "Code", href: "https://github.com/NTUMARS/ODE-POLICY" },
        ],
      },
      {
        title: "Δ Flow Matching for Robot Foundation Models",
        authors: [
          "Kuangji Zuo*", "Tuo An*", "Xinying Guo", "Gen Li", "Mengfei Zhao", "Jiaqi Bai",
          "Bofan Lyu", "Zhuoyuan Yu", "Jinghan Yang", "Jiayi Li", "Jindou Jia†", "Jianfei Yang†",
        ],
        venue: "arXiv",
        year: 2026,
        basedOn: a2aFlowMatching,
        tags: ["Flow Matching", "VLA", "WAM", "One-Step"],
        image: "/images/delta-flow-teaser.jpg",
        clip: "delta-flow",
        links: [
          { label: "Paper", href: "https://arxiv.org/abs/2610.15794" },
          { label: "Project", href: "https://zuo-kuangji.github.io/delta-flow/" },
          { label: "Code", href: "https://github.com/NTUMARS/delta-flow-matching" },
        ],
      },
      {
        title: "AURA: Adaptive Uncertainty Enables Emergent Robot Behaviors Without Scaling",
        authors: [
          "Jindou Jia*", "Tuo An*", "Yuxuan Hu*", "Mengfei Zhao*", "Gen Li", "Kuangji Zuo",
          "Jiaqi Bai", "Bofan Lyu", "Jingliang Li", "Yilun Du", "Jianfei Yang†",
        ],
        venue: "preprint",
        year: 2026,
        tags: ["Visuomotor Policy", "Uncertainty", "Multimodality"],
        image: "/images/aura-framework.jpg",
        clip: "aura",
        links: [
          { label: "Project", href: "https://ntumars.github.io/AURA/" },
          { label: "Code", href: "https://github.com/NTUMARS/AURA_Policy" },
        ],
      },
      {
        title: "Unified Condition-Action Modeling for Accurate One-Step Action Generation",
        authors: [
          "Xinyu Zhou*", "Zikun Cai*", "Kuangji Zuo", "Gen Li", "Boyu Ma", "Yanshuo Lu",
          "Yutong Song", "Mingqi Yuan", "Jiayu Chen†", "Jianfei Yang†",
        ],
        venue: "CoRL",
        year: 2026,
        tags: ["Flow Matching", "Visuomotor Policy", "One-Step"],
        image: "/images/uca-flow-figure.jpg",
        clip: "uca-flow",
        links: [
          { label: "Paper", href: "https://arxiv.org/abs/2608.16153" },
          { label: "Project", href: "https://uca-policy.github.io/UCA.github.io/" },
          { label: "Code", href: "https://github.com/Juggler8338/UCA" },
        ],
      },
      {
        title: "FLASH: Efficient Visuomotor Policy via Sparse Sampling",
        authors: [
          "Jiaqi Bai*", "Jindou Jia*", "Yuxuan Hu", "Gen Li", "Xiangyu Chen", "Tuo An",
          "Kuangji Zuo", "Jianfei Yang†",
        ],
        venue: "NeurIPS",
        year: 2026,
        tags: ["Visuomotor Policy", "Flow Matching", "One-Step"],
        image: "/images/flash-teaser.jpg",
        clip: "flash",
        links: [
          { label: "Paper", href: "https://arxiv.org/abs/2605.15492" },
          { label: "Project", href: "https://b1ue-jay.github.io/FLASH/" },
          { label: "Code", href: "https://github.com/B1ue-Jay/FLASH" },
        ],
      },
    ],
  },
  {
    title: "Human-Robot Interaction",
    papers: [
      {
        title:
          "Gaze2Act: Gaze-Conditioned Vision-Language-Action Policies for Interactive Robot Manipulation",
        authors: [
          "Kuangji Zuo*", "Gen Li*", "Bofan Lyu", "Yanshuo Lu", "Boyu Ma", "Shijia Han",
          "Xinyu Zhou", "Xichen Yuan", "Chuhao Zhou", "Jiaqi Bai", "Geng Li", "Jianfei Yang†",
        ],
        venue: "ICLR",
        year: 2027,
        tags: ["VLA", "Gaze", "Humanoid"],
        image: "/images/gaze2act-poster.jpg",
        clip: "gaze2act",
        links: [
          { label: "Paper", href: "https://arxiv.org/abs/2605.30282" },
          { label: "Project", href: "https://zuo-kuangji.github.io/Gaze2Act/" },
          { label: "Code", href: "https://github.com/zuo-kuangji/Gaze2Act" },
        ],
      },
      {
        title: "EM-Fall: Embodied mmWave Sensing for Day-and-Night Fall Detection on Humanoid Robots",
        authors: [
          "Yanshuo Lu", "Yuxuan Hu", "Shenghai Yuan", "Xinyu Zhou", "Kuangji Zuo", "Bofan Lyu",
          "XiChen Yuan", "Jianfei Yang†",
        ],
        venue: "IROS",
        year: 2026,
        tags: ["mmWave", "Humanoid", "Fall Detection"],
        image: "/images/emfall-figure.jpg",
        clip: "em-fall",
        links: [
          { label: "Paper", href: "https://arxiv.org/abs/2606.11109" },
          { label: "Project", href: "https://lu-yanshuo.github.io/EM-Fall-Webpage/" },
        ],
      },
    ],
  },
];

type ListedPublication = Publication & { area: string };

type PublicationSection = {
  title: string;
  titleZh: string;
  papers: ListedPublication[];
  collapsed?: boolean;
};

const contributions = researchAreas.flatMap(({ title, papers }) =>
  papers.flatMap((paper) => {
    const index = paper.authors.findIndex((author) => author.replace(/[*†‡]+$/, "") === profile.name);
    if (index < 0) return [];

    return [{
      paper: { ...paper, area: title },
      position: index + 1,
      equalContribution: paper.authors[index].includes("*"),
    }];
  }),
).sort((a, b) => a.position - b.position);

export const sections: PublicationSection[] = [
  {
    title: "First on the author list",
    titleZh: "第一署名",
    papers: contributions.filter(({ position }) => position === 1).map(({ paper }) => paper),
  },
  {
    title: "Co-first author",
    titleZh: "共同第一作者",
    papers: contributions.filter(({ position, equalContribution }) => position > 1 && equalContribution).map(({ paper }) => paper),
  },
  {
    title: "Second or third author",
    titleZh: "第二或第三作者",
    papers: contributions.filter(({ position, equalContribution }) => position > 1 && position <= 3 && !equalContribution).map(({ paper }) => paper),
  },
  {
    title: "Other co-authored papers",
    titleZh: "其他合作论文",
    papers: contributions.filter(({ position, equalContribution }) => position > 3 && !equalContribution).map(({ paper }) => paper),
    collapsed: true,
  },
];
