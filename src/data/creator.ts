export type SocialId = "github" | "x" | "linkedin" | "instagram";

export type SocialLink = {
  id: SocialId;
  label: string;
  handle: string;
  href: string;
};

export const creator = {
  name: "Saif Ahmad",
  role: "Creator & Developer",
  photo: "/creator.png",
  email: "saif4ahmad30@gmail.com",
  bio: "I built Chronova to make everyday time and date tasks fast, private, and frustration-free. Every tool runs right in your browser — no accounts, no tracking, and no unnecessary network calls.",
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "@Saifahmad-crypto",
      href: "https://github.com/Saifahmad-crypto",
    },
    {
      id: "x",
      label: "X (Twitter)",
      handle: "@Saif4hmad",
      href: "https://x.com/Saif4hmad",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "Saif Ahmad",
      href: "https://www.linkedin.com/in/saif-ahmad-tech",
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@saif_4hmad",
      href: "https://www.instagram.com/saif_4hmad",
    },
  ] satisfies SocialLink[],
} as const;
