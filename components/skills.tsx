import { Cloud, Database, Gauge, Layout, Route, Server, Smartphone, Terminal } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const skillCategories = [
  {
    id: "frontend",
    title: "Frontend",
    icon: Layout,
    skills: [
      { label: "React", icons: ["react"] },
      { label: "Next.js", icons: ["nextjs"] },
      { label: "TypeScript", icons: ["typescript"] },
      { label: "Tailwind CSS", icons: ["tailwindcss"] },
      { label: "Redux", icons: ["redux"] },
      { label: "HTML5/CSS3", icons: ["html5", "css3"] },
      { label: "JavaScript", icons: ["javascript"] },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    icon: Server,
    skills: [
      { label: "Node.js", icons: ["nodejs"] },
      { label: "Express", icons: ["express"] },
      { label: "NestJS", icons: ["nestjs"] },
      { label: "Python", icons: ["python"] },
      { label: "Django", icons: ["django"] },
      { label: "REST APIs", icons: [Route] },
      { label: "GraphQL", icons: ["graphql"] },
    ],
  },
  {
    id: "data",
    title: "Banco de dados",
    icon: Database,
    skills: [
      { label: "MongoDB", icons: ["mongodb"] },
      { label: "PostgreSQL", icons: ["postgresql"] },
      { label: "MySQL", icons: ["mysql"] },
      { label: "Firebase", icons: ["firebase"] },
      { label: "Prisma", icons: ["prisma"] },
      { label: "Supabase", icons: ["supabase"] },
    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    icon: Smartphone,
    skills: [
      { label: "React Native", icons: ["reactnative"] },
      { label: "Expo", icons: ["expo"] },
      { label: "Otimização de apps", icons: [Gauge] },
    ],
  },
  {
    id: "devops",
    title: "DevOps",
    icon: Cloud,
    skills: [
      { label: "Docker", icons: ["docker"] },
      { label: "Vercel", icons: ["vercel"] },
      { label: "GitHub Actions", icons: ["githubactions"] },
    ],
  },
  {
    id: "tools",
    title: "Ferramentas",
    icon: Terminal,
    skills: [
      { label: "Git", icons: ["git"] },
      { label: "GitHub", icons: ["github"] },
      { label: "GitLab", icons: ["gitlab"] },
      { label: "VS Code", icons: ["vscode"] },
      { label: "Postman", icons: ["postman"] },
      { label: "Notion", icons: ["notion"] },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" tabIndex={-1} aria-labelledby="skills-title" className="portfolio-section portfolio-skills">
      <div className="portfolio-shell">
        <div className="portfolio-section-heading">
          <div>
            <p className="portfolio-section-label">Habilidades</p>
            <h2 id="skills-title" className="portfolio-section-title">Minha stack.</h2>
          </div>
          <p className="portfolio-section-intro">Tecnologias que uso para construir, testar e publicar aplicações.</p>
        </div>

        <Tabs defaultValue={skillCategories[0].id} className="portfolio-skill-board">
          <TabsList aria-label="Categorias de habilidades" className="portfolio-skill-tabs">
            {skillCategories.map(({ id, title, icon: Icon }) => (
              <TabsTrigger key={id} value={id} className="portfolio-skill-tab">
                <Icon aria-hidden="true" size={19} />
                {title}
              </TabsTrigger>
            ))}
          </TabsList>
          {skillCategories.map(({ id, title, icon: Icon, skills }) => (
            <TabsContent key={id} value={id} forceMount className="portfolio-skill-panel">
              <ul className="portfolio-skill-list" aria-label={`Tecnologias de ${title}`}>
                {skills.map(({ label, icons }) => (
                  <li key={label}>
                    <span className="portfolio-skill-icons" aria-hidden="true">
                      {icons.map((SkillIcon) => typeof SkillIcon === "string" ? (
                        <svg key={SkillIcon} className="portfolio-skill-icon" fill="currentColor" focusable="false">
                          <use href={`/stack-icons.svg#${SkillIcon}`} />
                        </svg>
                      ) : (
                        <SkillIcon key={label} className="portfolio-skill-icon" focusable="false" />
                      ))}
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
              <Icon aria-hidden="true" className="portfolio-skill-art" />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
