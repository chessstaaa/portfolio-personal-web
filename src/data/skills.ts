import type { IconType } from "react-icons";
import { IoLogoTableau } from "react-icons/io5";
import {
  SiApacheairflow, SiApachespark, SiCss, SiDocker, SiElastic, SiExpress, SiFigma, SiGithub,
  SiHtml5, SiHuggingface, SiJavascript, SiJupyter, SiMongodb, SiMysql, SiNextdotjs,
  SiNodedotjs, SiNumpy, SiPandas, SiPostgresql, SiPrisma, SiPython, SiReact, SiScikitlearn,
  SiScipy, SiStreamlit, SiSupabase, SiTailwindcss, SiTensorflow, SiTypescript, SiVercel,
} from "react-icons/si";
import { TbBrandAdobeAfterEffect, TbBrandAdobePhotoshop, TbBrandAdobePremiere } from "react-icons/tb";

// Items with no logo in react-icons carry a short monogram instead of a stand-in icon.
export type Skill = { name: string; icon?: IconType; mono?: string };

export const skills: Skill[] = [
  { name: "Python", icon: SiPython },
  { name: "SQL", mono: "SQL" },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Pandas", icon: SiPandas },
  { name: "NumPy", icon: SiNumpy },
  { name: "BeautifulSoup", mono: "BS4" },
  { name: "Matplotlib", mono: "Mpl" },
  { name: "Seaborn", mono: "Sb" },
  { name: "SciPy", icon: SiScipy },
  { name: "Scikit-learn", icon: SiScikitlearn },
  { name: "Tableau", icon: IoLogoTableau },
  { name: "GitHub", icon: SiGithub },
  { name: "Jupyter", icon: SiJupyter },
  { name: "Streamlit", icon: SiStreamlit },
  { name: "Hugging Face", icon: SiHuggingface },
  { name: "Elasticsearch", icon: SiElastic },
  { name: "Great Expectations", mono: "GE" },
  { name: "Apache Airflow", icon: SiApacheairflow },
  { name: "Apache Spark", icon: SiApachespark },
  { name: "AWS", mono: "AWS" },
  { name: "TensorFlow", icon: SiTensorflow },
  { name: "HTML5", icon: SiHtml5 },
  { name: "CSS3", icon: SiCss },
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express.js", icon: SiExpress },
  { name: "REST API", mono: "API" },
  { name: "MySQL", icon: SiMysql },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Supabase", icon: SiSupabase },
  { name: "Prisma", icon: SiPrisma },
  { name: "Docker", icon: SiDocker },
  { name: "Vercel", icon: SiVercel },
  { name: "Figma", icon: SiFigma },
  { name: "Adobe Photoshop", icon: TbBrandAdobePhotoshop },
  { name: "Adobe Premiere Pro", icon: TbBrandAdobePremiere },
  { name: "Adobe After Effects", icon: TbBrandAdobeAfterEffect },
  { name: "Clip Studio Paint", mono: "CSP" },
];
