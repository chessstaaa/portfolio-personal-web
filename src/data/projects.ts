export type Project = {
  title: string;
  category: string;
  date: string;
  description: string;
  image: string;
  repo: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    title: "Personal Website",
    category: "Web Design",
    date: "NOV 2025",
    description:
      "This is my personal portfolio website showcasing my background, projects, and tech skills. It's designed with a clean and responsive layout for easy navigation.",
    image: "ImgAssets/personal-porto-web.png",
    repo: "https://github.com/chessstaaa/portfolio-web",
  },
];
