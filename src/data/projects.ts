export type Project = {
  title: string;
  category: string;
  date: string;
  description: string;
  image: string;
  repo?: string;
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
  {
    title: "Sample Project",
    category: "Placeholder",
    date: "TBD",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus tincidunt, justo non posuere consequat, neque augue malesuada erat, in facilisis lorem mi a libero. Curabitur vitae lectus sed velit tempor consequat. Integer dignissim, arcu in volutpat luctus, urna massa blandit justo, at posuere ipsum erat a neque. Donec euismod, sapien at tincidunt interdum, nibh erat tincidunt mauris, vel tincidunt augue lorem sed nisl.",
    image: "ImgAssets/sample-project.png",
  },
];
