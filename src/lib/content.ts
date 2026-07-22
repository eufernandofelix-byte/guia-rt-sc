import journey from "@/content/journey.json";

export type SlideType = "idea" | "video" | "document" | "quiz" | "summary";

export type Slide = {
  id: string;
  type: SlideType;
  kicker: string;
  title: string;
  body: string;
  image?: string;
  videoUrl?: string;
  document?: { label: string; url: string };
  quiz?: { options: string[]; answer: number; explanation: string };
};

export type Module = {
  id: string;
  title: string;
  slides: Slide[];
};

export type Journey = {
  brand: string;
  subtitle: string;
  modules: Module[];
};

export const experience = journey as Journey;
export const slides = experience.modules.flatMap((module) =>
  module.slides.map((slide) => ({ ...slide, moduleId: module.id, moduleTitle: module.title }))
);
