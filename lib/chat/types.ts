export type Role = "user" | "bot";

export type Message = {
  id: string;
  role: Role;
  content: string;
};
