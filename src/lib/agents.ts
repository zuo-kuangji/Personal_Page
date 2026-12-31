// Plain-text and Markdown views of the profile, for search engines and AI agents.
import { profile } from "../content/profile";
import { news } from "../content/news";
import { formatVenue, sections } from "../content/publications";
import { formatMonth } from "../i18n";

/** Markdown -> plain text (drops **bold** and [link](url) syntax). */
export const plain = (md: string) => md.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[(.+?)\]\((.+?)\)/g, "$1");

export const summary = `${profile.name} (${profile.chineseName}) conducts research at ${profile.affiliation}, advised by ${profile.advisor.name}. Research: embodied AI for humanoid robots, including vision-language-action (VLA) models, world action models (WAM), robot action generation (ODE Policy, Δ Flow Matching, UCA-Flow), humanoid locomotion, and gaze-based human-robot interaction (Gaze2Act). Builds and tests policies on real hardware, mainly humanoids with dexterous hands, including whole-body teleoperation and real-robot deployment.`;

const authorLine = (authors: string[]) => authors.join(", ");
const papers = sections.flatMap((section) => section.papers);

export function llmsTxt() {
  const lines = [
    `# ${profile.name} (${profile.chineseName})`,
    "",
    `> ${summary}`,
    "",
    ...profile.bio.flatMap((p) => [plain(p), ""]),
    `Hands-on: ${profile.handsOn.join("; ")}.`,
    "",
    "## Publications",
    "",
    ...papers.map((pub) => {
      const links = pub.links.map((l) => `${l.label}: ${l.href}`).join(" · ");
      const related = pub.basedOn ? ` Builds on ${pub.basedOn.title} (${pub.basedOn.venue} ${pub.basedOn.year}): ${pub.basedOn.href}` : "";
      return `- ${pub.title} — ${formatVenue(pub)}. Area: ${pub.area}. Tags: ${pub.tags.join(", ")}. ${links}${related}`;
    }),
    "",
    "## Links",
    "",
    `- Homepage: ${profile.homepage}/`,
    `- Full profile in Markdown: ${profile.homepage}/index.md`,
    `- Chinese homepage (中文主页): ${profile.homepage}/zh/`,
    `- Email: ${profile.email}`,
    ...profile.links.map((l) => `- ${l.label}: ${l.href}`),
    "",
  ];
  return lines.join("\n");
}

export function indexMd() {
  const lines = [
    `# ${profile.name} (${profile.chineseName})`,
    "",
    `${profile.affiliation}. Homepage: ${profile.homepage}/`,
    "",
    ...profile.bio.flatMap((p) => [p, ""]),
    "## Hands-on experience",
    "",
    ...profile.handsOn.map((s) => `- ${s}`),
    "",
    "## News",
    "",
    ...news.map((item) => {
      const related = item.basedOn ? ` It builds on ${item.basedOn.title} ([${item.basedOn.venue} ${item.basedOn.year}](${item.basedOn.href})).` : "";
      const credit = item.collaborator ? ` In collaboration with [${item.collaborator.name}](${item.collaborator.href}).` : "";
      const links = item.links?.map((link) => ` [${link.label}](${link.href})`).join("") ?? "";
      return `- **${formatMonth(item.month, "en")}** ${item.text}${related}${credit}${links}`;
    }),
    "",
    "## Publications",
    "",
    "\\* Equal contribution, † corresponding author.",
    "",
    ...sections.flatMap((section) => [
      `### ${section.title}`,
      "",
      ...section.papers.flatMap((pub) => [
        `- **${pub.title}**  `,
        `  ${authorLine(pub.authors).replace(profile.name, `**${profile.name}**`)}  `,
        `  *${formatVenue(pub)}*. ${pub.links.map((l) => `[${l.label}](${l.href})`).join(" · ")}  `,
        ...(pub.basedOn ? [`  Builds on [${pub.basedOn.title}](${pub.basedOn.href}) (${pub.basedOn.venue} ${pub.basedOn.year}).  `] : []),
        `  Tags: ${pub.tags.join(", ")}`,
        "",
      ]),
    ]),
    "## Contact",
    "",
    `- Email: \`${profile.email}\``,
    ...profile.links.map((l) => `- [${l.label}](${l.href})`),
    "",
  ];
  return lines.join("\n");
}
