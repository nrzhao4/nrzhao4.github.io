export type Photo = { src: string; alt: string };

export type CardContent = {
  /** Unique within its page. */
  id: string;
  name: string;
  subtitle: string;
  /** `null` shows a marked placeholder until there is a photo. */
  photo: Photo | null;
  skills: readonly string[];
  summary: string;
};
