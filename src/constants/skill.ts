export interface SubBranch {
    id: string;
    label: string;
    dot: string;
}

export interface BranchNode {
    id: string;
    label: string;
    dot: string;
    subNodes?: SubBranch[];
}

export interface FlowStage {
    id: string;
    code: string;
    title: string;
    branches: BranchNode[];
    finalLabel?: string;
}

export const stageDesign: FlowStage = {
    id: "design",
    code: "01",
    title: "System Design",
    branches: [
        { id: "flowchart", label: "Flowchart", dot: "bg-amber-500" },
        { id: "schema-db", label: "Schema DB", dot: "bg-cyan-500" },
        { id: "ui-ux", label: "UI/UX Design", dot: "bg-purple-500" },
    ],
};

export const stageFrontend: FlowStage = {
    id: "frontend",
    code: "02",
    title: "Frontend",
    branches: [
        { id: "react", label: "React", dot: "bg-sky-400" },
        { id: "vue", label: "Vue", dot: "bg-emerald-500" },
        { id: "svelte", label: "Svelte", dot: "bg-orange-500" },
    ],
};

export const stageBackend: FlowStage = {
    id: "backend",
    code: "03",
    title: "Backend",
    branches: [
        { id: "laravel", label: "Laravel", dot: "bg-red-500" },
        { id: "nodejs", label: "Nodejs", dot: "bg-green-500" },
        { id: "gin", label: "Gin", dot: "bg-cyan-400" },
    ],
};

export const stageDevelopment: FlowStage = {
    id: "development",
    code: "04",
    title: "Development",
    branches: [
        { id: "coding", label: "Coding", dot: "bg-blue-500" },
        { id: "api-int", label: "API Integration", dot: "bg-indigo-500" },
        {
            id: "database",
            label: "Database",
            dot: "bg-cyan-500",
            subNodes: [
                { id: "postgres", label: "PostgreSQL", dot: "bg-sky-600" },
                { id: "mongodb", label: "MongoDB", dot: "bg-emerald-600" },
                { id: "firebase", label: "Firebase", dot: "bg-amber-500" },
                { id: "supabase", label: "Supabase", dot: "bg-teal-500" },
            ],
        },
    ],
};

export const stageTesting: FlowStage = {
    id: "testing",
    code: "05",
    title: "Unit Testing",
    branches: [
        { id: "jest", label: "Jest", dot: "bg-rose-500" },
        { id: "cypress", label: "Cypress", dot: "bg-teal-500" },
    ],
};

export const stageBuild: FlowStage = {
    id: "build",
    code: "06",
    title: "Build",
    branches: [
        { id: "cicd", label: "CI/CD", dot: "bg-blue-500" },
        { id: "github", label: "Github", dot: "bg-neutral-800" },
    ],
};

export const stageDeploy: FlowStage = {
    id: "deploy",
    code: "07",
    title: "Deploy",
    branches: [
        { id: "vercel", label: "Vercel", dot: "bg-neutral-900" },
        { id: "netlify", label: "Netlify", dot: "bg-teal-400" },
        { id: "prod-server", label: "Production", dot: "bg-emerald-500" },
    ],
    finalLabel: "Live",
};

export const delays = {
    root: 0,
    design: { card: 120, branch: 210, gate: 330 },
    parallel: { card: 420, branch: 510, gate: 630 }, // 02 Frontend & 03 Backend
    dev: { card: 740, branch: 830, sub: 940, gate: 1060 },
    parallelQA: { card: 1170, branch: 1260, gate: 1380 }, // 05 Unit Testing & 06 Build
    deploy: { card: 1490, branch: 1580, gate: 1700, live: 1760 }, // 07 Deploy + Live
};
