export interface ProjectItem {
    id: string;
    number: string;
    title: string;
    tagline: string;
    description: string;
    stacks: string[];

    is_hot?: boolean;
    cli_command?: string;
    is_azure?: boolean;

    live_url: string;
    repo_url: string;
}

export const projects: ProjectItem[] = [
    {
        id: "ikazuchi",
        number: "01",
        title: "Ikazuchi Desktop App",
        tagline: "High-Performance Code DevTools",
        description:
            "Developer-tools for minifying, simplifying, and comparing code with native high performance across all platforms (Windows, macOS, Linux). Also available directly via CLI.",
        stacks: ["Tauri", "Rust", "Vue", "CLI", "Cross-Platform"],
        is_hot: true,
        cli_command: "npm install ikz",
        is_azure: true,
        live_url: "#",
        repo_url: "#",
    },
    {
        id: "sevior",
        number: "02",
        title: "Sevior",
        tagline: "Multi-Tenancy SaaS Project Management",
        description:
            "Enterprise-ready SaaS Multi-Tenancy Project Management platform engineered for isolated workspaces, real-time task pipelines, and scalable team collaboration.",
        stacks: ["Gin (Golang)", "Next.js", "Shadcn/ui", "PostgreSQL", "Neon"],
        live_url: "#",
        repo_url: "#",
    },
    {
        id: "artilia-ui",
        number: "03",
        title: "ArtiliaUI",
        tagline: "macOS-Inspired Component Library",
        description:
            "A focused UI component library bringing sleek macOS aesthetics to the web—built like shadcn/ui but dedicated purely to refined, copy-pasteable interface components.",
        stacks: ["Fumadocs", "Tailwind CSS", "Clack", "Chalk", "Shiki"],
        live_url: "#",
        repo_url: "#",
    },
    {
        id: "issm-virspeed",
        number: "04",
        title: "ISSM-Virspeed",
        tagline: "Shift Management Information System",
        description:
            "Web-based Information System Management for workforce shift scheduling, attendance tracking, and operational reporting with a decoupled full-stack architecture.",
        stacks: ["Next.js", "Laravel", "Shadcn/ui", "Prisma", "Neon"],
        live_url: "#",
        repo_url: "#",
    },
    {
        id: "areact",
        number: "05",
        title: "Areact",
        tagline: "Cloud Folder & File Management",
        description:
            "Structured folder and file management system pairing a reactive single-page client with a robust enterprise MVC backend for secure document organization.",
        stacks: ["Vite", "React", "ASP.NET", "C# (C Sharp)"],
        live_url: "#",
        repo_url: "#",
    },
    {
        id: "arthiporia-rg",
        number: "06",
        title: "Arthiporia RG",
        tagline: "AI-Powered Profile Builder PWA",
        description:
            "Progressive Web App for building professional portfolios and resumes powered by generative AI assistance, seamless authentication, and realtime cloud sync.",
        stacks: ["Next.js", "Clerk", "FastAPI", "Firebase", "AI-PWA"],
        live_url: "#",
        repo_url: "#",
    },
];
