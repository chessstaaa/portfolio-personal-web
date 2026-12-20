import { existsSync } from "node:fs";
import path from "node:path";
import { projects } from "@/data/projects";
import PortfolioView from "./PortfolioView";

// The file check needs node:fs, so it runs here on the server and the client carousel receives the result.
export default function Portfolio() {
  const items = projects.map((p) => ({ ...p, hasImage: existsSync(path.join(process.cwd(), "public", p.image)) }));
  return <PortfolioView projects={items} />;
}
