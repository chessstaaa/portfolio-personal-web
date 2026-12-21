export type Experience = {
  role: string;
  company: string;
  description: string;
  location: string;
  period: string;
  type?: "Internship" | "Bootcamp";
  program?: string;
  certificateUrl?: string;
};

const placeholder =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum, sed explicabo, voluptates nemo fuga repellat, beatae mollitia iusto nostrum minima error. Doloribus vitae laboriosam deleniti ratione possimus officiis facilis ipsam?";

export const experiences: Experience[] = [
  { role: "Graphic Designer", company: "PT. Art Indonesia", description: placeholder, location: "North Jakarta", period: "2022-2023", type: "Internship" },
  { role: "Student", company: "Purwadhika", description: placeholder, location: "South Jakarta", period: "2024-2025", type: "Bootcamp", program: "UI/UX Design" },
  { role: "Student", company: "Purwadhika", description: placeholder, location: "South Jakarta", period: "2024-2025", type: "Bootcamp", program: "Frontend Development" },
  { role: "Student", company: "Purwadhika", description: placeholder, location: "South Jakarta", period: "2024-2025", type: "Bootcamp", program: "Backend Development" },
];
