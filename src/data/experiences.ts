export type Experience = {
  role: string;
  company: string;
  description: string;
  location: string;
  period: string;
  type?: "Internship" | "Bootcamp";
  program?: string;
  certificateUrl?: string;
  technologies?: string[];
};

const placeholder =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum, sed explicabo, voluptates nemo fuga repellat, beatae mollitia iusto nostrum minima error. Doloribus vitae laboriosam deleniti ratione possimus officiis facilis ipsam?";
  
const data_science_experiences =
  "Enrolled in an intensive Data Science & Machine Learning bootcamp covering analytics, ML deployment, big data, and AI systems, where I analyzed data with Python, SQL, and PostgreSQL and built Tableau dashboards, engineered supervised and unsupervised models deployed via Streamlit and Hugging Face, and built data pipelines and deep learning, NLP, and CV workflows using Docker, Airflow, Spark, Elasticsearch, Great Expectations, TensorFlow, and AWS, delivering real-case projects with interactive analytics dashboards, clean data pipelines, and lightweight model prototypes."

const full_stack_experiences =
  "Enrolled in an intensive full-stack web development bootcamp covering programming fundamentals (Git/GitHub, OOP, data structures), frontend engineering, backend architecture, Docker, TDD, and CI/CD workflows, where I built responsive React/Next.js apps with SEO, state management, and form validation alongside Express REST APIs, database design with ORM, RBAC authentication, and caching and debugging, delivering containerized and cloud-deployed projects with smooth UI rendering, SEO-ready pages, and consistent backend data flow."

const jict_experiences =
  "Working as a Hardware & Communication Analyst intern to evaluate an OCR-based container gate system, I mapped its components, architecture, and business workflows through on-site observations and analyzed how it detects container IDs, damage, and transaction data for validation, concluding with a consolidated report documenting key findings and actionable recommendations for verification reliability."

  export const experiences: Experience[] = [
  { role: "Data Science & Machine Learning Student", company: "Hacktiv8 Indonesia", description: data_science_experiences, location: "South Jakarta", period: "OCT 2026 - DEC 2026", type: "Bootcamp", program: "Data Science and Machine Learning", certificateUrl: "https://drive.google.com/file/d/1d2dzJIOZUAaH417RDh1fqEh7BFQ9WL00/view?usp=sharing", technologies: ["Python", "SQL", "PostgreSQL", "Pandas", "NumPy", "Seaborn", "Tableau", "Scikit-learn", "SciPy", "TensorFlow", "Streamlit", "Docker", "Elasticsearch", "Great Expectations", "Apache Airflow", "AWS"]},
  { role: "Full-Stack Web Development Student", company: "Purwadhika Digital School", description: full_stack_experiences, location: "Remote", period: "OCT 2025 - DEC 2025", type: "Bootcamp", program: "Full-Stack Web Development", certificateUrl: "https://drive.google.com/file/d/1RJqdD7hBEsc9AIhpQxWGp4wWCjktT8RC/view?usp=sharing", technologies: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js", "Express.js", "REST API", "PostgreSQL", "MySQL", "Supabase", "Prisma", "Docker", "Vercel"]},
  { role: "Hardware & Communication Analyst Intern", company: "PT. Jakarta International Container Terminal", description: jict_experiences, location: "North Jakarta", period: "JUL 2025 - AUG 2025", type: "Internship", certificateUrl: "https://drive.google.com/file/d/1FMoxYOYMib-IcljLAO5TO6jN6KC-oPg-/view?usp=sharing"},
];
