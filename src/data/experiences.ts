export type Experience = {
  role: string;
  company: string;
  description: string;
  location: string;
  period: string;
};

const placeholder =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum, sed explicabo, voluptates nemo fuga repellat, beatae mollitia iusto nostrum minima error. Doloribus vitae laboriosam deleniti ratione possimus officiis facilis ipsam?";

export const experiences: Experience[] = [
  { role: "Graphic Designer", company: "PT. Art Indonesia", description: placeholder, location: "North Jakarta", period: "2022-2023" },
  { role: "UI/UX Designer", company: "Purwadhika", description: placeholder, location: "South Jakarta", period: "2024-2025" },
  { role: "Frontend Developer", company: "Purwadhika", description: placeholder, location: "South Jakarta", period: "2024-2025" },
  { role: "Backend Developer", company: "Purwadhika", description: placeholder, location: "South Jakarta", period: "2024-2025" },
];
