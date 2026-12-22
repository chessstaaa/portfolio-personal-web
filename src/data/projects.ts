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
    title: "Company Website",
    category: "Web Design",
    date: "NOV 2025",
    description:
      "A frontend website inspired by the official 2025 Red Bull Racing F1 Team design, featuring a modern look, smooth animations, and a professional feel focused on aesthetics and user experience.",
    image: "ImgAssets/company-web.png",
    repo: "https://github.com/chessstaaa/company-website",
    demo: "https://company-website-rbr.vercel.app/"
  },
  {
    title: "RYBtravel Website",
    category: "Web Design",
    date: "MAR 2025",
    description:
      "RYBtravel is an interactive map website showing travel and bus agencies around Greater Bandung. It’s built with React.js, Tailwind CSS, and Leaflet, using Google Maps and scraped data stored in a MySQL database.",
    image: "ImgAssets/rybtravel-web.png",
    repo: "https://github.com/chessstaaa/rybtravel-website",
    demo: "https://rybtravel-website.vercel.app/"
  },
];
