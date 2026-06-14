export type LetterStatus = "new" | "replied" | "archived";

export type Letter = {
  id: string;
  slug: string;
  nickname: string | null;
  category: string;
  content: string;
  reply: string | null;
  is_public: boolean;
  status: LetterStatus;
  created_at: string;
  replied_at: string | null;
};
