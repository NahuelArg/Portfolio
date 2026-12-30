export interface INavLink {
    id: "projects" | "work" | "about" | "contact";
}

export interface IExperience {
    slug: string;
    metric?: string;
}

/** Shape of `experiences.<slug>` in the locale files. */
export interface IExperienceCopy {
    title: string;
    company_name: string;
    date: string;
    metricLabel?: string;
    points: string[];
}

/** Keys of `about.techCategories` in the locale files, in display order. */
export const TECH_CATEGORIES = ["server", "database", "interface", "tools", "ai", "learning"] as const;
export type TechCategory = (typeof TECH_CATEGORIES)[number];

export interface ITechnology {
    id: number;
    name: string;
    category: TechCategory;
}

export interface IProject {
    slug: string;
    tags: string[];
    image: { src: string; width: number; height: number };
    source_code_link?: string;
    app_link?: string;
    video_link?: string;
}

/** Shape of `projects.<slug>` in the locale files. */
export interface IProjectCopy {
    name: string;
    description: string;
    highlights: string[];
}
