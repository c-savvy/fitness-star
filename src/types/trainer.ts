import type { ReactNode } from "react";

export type Trainer = {
    id: number;
    name: string;
    position: 'Аква' | 'Тренажерный зал' | 'Массаж';
    shortDescription: string;
    fullDescription: ReactNode;
    image: string;
};