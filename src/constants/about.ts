export interface experienceItem {
  company: string;
  role: string;
  period: string;
}

export interface hobbyItem {
  title: string;
  desc: string;
}

export const experiences = [
    {
        company: "PT Geektech Karya Indonesia",
        role: "Frontend Developer",
        period: "2026 - NOW",
    },
    {
        company: "PT Aplikanusa Lintasarta",
        role: "Internship Software Engineer",
        period: "2026 - NOW",
    },
];

export const hobbies = [
    {
        title: "Music",
        desc: "Guitar, Bass, Piano, and Drum.",
    },
    {
        title: "Write",
        desc: "Novel, Quotes, and Mind.",
    },
    {
        title: "Drawing",
        desc: "Abstract, and Imagination.",
    },
    {
        title: "Read",
        desc: "Novel, Manga, Comics and Documentation.",
    },
];
