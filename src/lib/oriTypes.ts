/** Shared shapes for Ori's scripted classroom answers. */
export type OriSource = { id: string; title: string; meta: string };

export type OriReply = {
  label: string;
  title: string;
  body: string;
  worked?: string;
  sources: OriSource[];
};

export type OriTopic = OriReply & {
  question: string;
  keywords: string[];
};
