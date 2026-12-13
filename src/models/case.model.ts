
export interface Case {
    _id: string;
    code: string;
    order: number;
    title: string;
    description: string;
    image?: string;
}


export type CaseStatus = "completed" | "active" | "available" | "locked";