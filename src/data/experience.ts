export interface Achievement {
  title: string;
  subtitle: string;
  period: string;
  description: string;
  tags: string[];
}

export const achievements: Achievement[] = [
  {
    title: "Official LangChain Integration",
    subtitle: "langchain-google-classroom — Featured in LangChain Docs",
    period: "Aug 2026",
    description:
      "Built an open-source Google Classroom document loader that became an official LangChain integration, featured in their documentation alongside first-party loaders.",
    tags: ["Open Source", "LangChain", "PyPI"],
  },
  {
    title: "Hack4Good by Notion",
    subtitle: "1st Place — State-Level Hackathon",
    period: "2026",
    description:
      "Built a project using Notion's API and won 1st place in this state-level hackathon.",
    tags: ["Hackathon", "1st Place"],
  },
  {
    title: "Kaggle Competition",
    subtitle: "1st Place — CNN Skin Lesion Classification",
    period: "2025",
    description:
      "Placed 1st in a competition focused on classifying skin lesions using Convolutional Neural Networks.",
    tags: ["Kaggle", "Deep Learning", "1st Place"],
  },
  {
    title: "Codeforces — Specialist",
    subtitle: "Max Rating: 1448 · 750+ Problems Solved",
    period: "2026 — Present",
    description:
      "Active in competitive programming. Reached Specialist rank on Codeforces and have solved 750+ problems across various platforms.",
    tags: ["Competitive Programming", "DSA"],
  },
  {
    title: "AXIOS ML Wing Coordinator",
    subtitle: "ML Wing Coordinator @ IIIT Lucknow",
    period: "Aug 2026 — Present",
    description:
      "Leading the ML wing for our college's technical society. Organize events, mentor juniors in machine learning, and coordinate wing activities.",
    tags: ["Leadership", "Machine Learning", "Teaching"],
  },
];
