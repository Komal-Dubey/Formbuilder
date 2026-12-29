import {
  Briefcase,
  CalendarCheck,
  LifeBuoy,
  type LucideIcon,
  MessageSquareHeart,
  ShoppingBag,
  Users,
} from "lucide-react";
import type { Field, Theme } from "@/lib/types";

type TemplateField = Pick<Field, "id" | "type" | "label"> & Partial<Field>;

export type Template = {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  theme: Partial<Theme>;
  fields: TemplateField[];
};

const NAME: TemplateField = { id: "name", type: "text", label: "Full name", required: true };
const EMAIL: TemplateField = { id: "email", type: "email", label: "Email address", required: true };
const PHONE: TemplateField = { id: "phone", type: "phone", label: "Phone number" };

export const TEMPLATES: Template[] = [
  {
    id: "job",
    icon: Briefcase,
    title: "Job application",
    description: "Tell us about yourself and the role you want.",
    theme: { color: "indigo", mode: "pages", perPage: 4 },
    fields: [
      NAME,
      EMAIL,
      PHONE,
      { id: "role", type: "radio", label: "Which role are you applying for?", required: true, options: ["Frontend developer", "Backend developer", "Full stack developer", "Tester"] },
      { id: "skills", type: "checkbox", label: "Your skills", options: ["JavaScript", "TypeScript", "React", "Node.js", "SQL", "Testing"] },
      { id: "years", type: "number", label: "Years of experience", required: true },
      { id: "start", type: "date", label: "When can you start?" },
      { id: "work", type: "textarea", label: "Describe a project you are proud of" },
    ],
  },
  {
    id: "event",
    icon: CalendarCheck,
    title: "Event registration",
    description: "Save your seat. It takes less than a minute.",
    theme: { color: "rose" },
    fields: [
      NAME,
      EMAIL,
      { id: "coming", type: "radio", label: "How will you join?", required: true, options: ["In person", "Online"] },
      { id: "food", type: "dropdown", label: "Food preference", options: ["Vegetarian", "Vegan", "No preference"], condition: { fieldId: "coming", value: "In person" } },
      { id: "guests", type: "number", label: "How many guests are you bringing?", condition: { fieldId: "coming", value: "In person" } },
    ],
  },
  {
    id: "feedback",
    icon: MessageSquareHeart,
    title: "Customer feedback",
    description: "Tell us what worked and what we should fix.",
    theme: { color: "green", mode: "steps" },
    fields: [
      { id: "rating", type: "rating", label: "How was your experience?", required: true },
      { id: "wrong", type: "textarea", label: "Sorry about that. What went wrong?", condition: { fieldId: "rating", value: "1" } },
      { id: "liked", type: "checkbox", label: "What did you like?", options: ["Quality", "Price", "Service", "Speed"] },
      { id: "better", type: "textarea", label: "What should we improve?" },
    ],
  },
  {
    id: "order",
    icon: ShoppingBag,
    title: "Order form",
    description: "Pick what you need and we will confirm by phone.",
    theme: { color: "orange", mode: "pages", perPage: 3 },
    fields: [
      { id: "item", type: "dropdown", label: "What would you like to order?", required: true, options: ["Small box", "Medium box", "Large box"] },
      { id: "count", type: "number", label: "How many?", required: true },
      { id: "date", type: "date", label: "Delivery date", required: true },
      NAME,
      { ...PHONE, required: true },
      { id: "address", type: "textarea", label: "Delivery address", required: true },
    ],
  },
  {
    id: "team",
    icon: Users,
    title: "Team check-in",
    description: "A short weekly update for the team.",
    theme: { color: "sky", mode: "steps" },
    fields: [
      NAME,
      { id: "mood", type: "rating", label: "How was your week?", required: true },
      { id: "done", type: "textarea", label: "What did you finish?" },
      { id: "blocked", type: "radio", label: "Is anything blocking you?", options: ["Yes", "No"] },
      { id: "blocker", type: "textarea", label: "What is blocking you?", required: true, condition: { fieldId: "blocked", value: "Yes" } },
    ],
  },
  {
    id: "support",
    icon: LifeBuoy,
    title: "Support request",
    description: "Describe the problem and we will get back to you.",
    theme: { color: "slate" },
    fields: [
      NAME,
      EMAIL,
      { id: "topic", type: "dropdown", label: "What is it about?", required: true, options: ["Billing", "Account", "Something is broken", "Other"] },
      { id: "details", type: "textarea", label: "What happened?", required: true },
    ],
  },
];
