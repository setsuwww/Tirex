import {
    FileText,
    PenTool,
    SlidersHorizontal,
    Code2,
    FlaskConical,
    Rocket,
} from "@lucide/astro";

export interface StackItem {
    id: string;
    title: string;
    description: string;
    icon: typeof FileText;
}

export const leftStack: StackItem[] = [
    {
        id: "discovery",
        title: "Discovery",
        description:
            "Understanding business goals, target users, and core problem statements to define clear project scope and measurable deliverables.",
        icon: FileText,
    },
    {
        id: "uiux",
        title: "UI/UX Design",
        description:
            "Crafting intuitive user flows, wireframes, and responsive design systems focused on clarity, accessibility, and modern aesthetics.",
        icon: PenTool,
    },
];

export const architectureService: StackItem = {
    id: "architecture",
    title: "Architecture",
    description:
        "The right technology is selected based on the product requirements. I design the application architecture, database structure, API contracts, and system flow.",
    icon: SlidersHorizontal,
};

export const middleStack: StackItem[] = [
    {
        id: "development",
        title: "Development",
        description:
            "Writing clean, maintainable, and scalable full-stack code using modern frameworks, type safety, and modular best practices.",
        icon: Code2,
    },
    {
        id: "testing",
        title: "Testing",
        description:
            "Ensuring reliability through unit testing, API validation, performance profiling, and cross-device compatibility checks.",
        icon: FlaskConical,
    },
];

export const deploymentService: StackItem = {
    id: "deployment",
    title: "Deployment",
    description:
        "The finished application moves from local development to production through containerization, CI/CD, server configuration, HTTPS, and monitoring.",
    icon: Rocket,
};
