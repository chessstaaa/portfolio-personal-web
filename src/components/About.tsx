import Photo from "./Photo";

export default function About() {
  return (
    <section id="about" className="bg-surface-alt">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[14rem_1fr] md:gap-16 md:py-28">
      <Photo src="ImgAssets/me-about.png" className="mx-auto max-w-56 md:mx-0 md:max-w-none" />
      <div className="flex max-w-[65ch] flex-col gap-6 leading-relaxed text-muted">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">ABOUT ME</h2>
        <p className="text-justify text-base lg:text-lg">
          I am a Computer Engineering graduate from Telkom University, Bandung, currently based in Bogor. I specialize in
          Full-Stack Web Development, building end-to-end web applications with modern frontend frameworks like React,
          Next.js, and Tailwind CSS alongside robust backend architectures using Node.js, Express.js, REST APIs, and
          relational/NoSQL databases. Alongside web engineering, I have strong capabilities in Data Analysis and Data
          Science—leveraging Python, Pandas, NumPy, and visualization tools such as Matplotlib, Seaborn, and Tableau to
          turn raw data into actionable insights.
        </p>
        <p className="text-justify text-base lg:text-lg">
          I am a driven and adaptable individual who enjoys bridging clean software engineering with data-driven
          decision-making. Committed to continuous growth, I am eager to contribute meaningfully to impactful projects
          across web development and data analytics.
        </p>
      </div>
      </div>
    </section>
  );
}
