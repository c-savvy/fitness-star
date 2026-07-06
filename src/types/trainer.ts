import type { ReactNode } from "react";

export type Trainer = {
    id: number;
    name: string;
    position: string;
    shortDescription: string;
    fullDescription: ReactNode;
    image: string;
};