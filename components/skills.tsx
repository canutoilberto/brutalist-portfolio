import { Cloud, Database, Layout, Server, Smartphone, Terminal } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const skillCategories = [
  {
    id: "frontend",
    title: "Frontend",
    icon: Layout,
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "HTML5/CSS3", "JavaScript"],
  },
  {
    id: "backend",
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express", "NestJS", "Python", "Django", "REST APIs", "GraphQL"],
  },
  {
    id: "data",
    title: "Banco de dados",
    icon: Database,
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Firebase", "Prisma", "Supabase"],
  },
  {
    id: "mobile",
    title: "Mobile",
    icon: Smartphone,
    skills: ["React Native", "Expo", "Otimização de apps"],
  },
  {
    id: "devops",
    title: "DevOps",
    icon: Cloud,
    skills: ["Docker", "Vercel", "GitHub Actions"],
  },
  {
    id: "tools",
    title: "Ferramentas",
    icon: Terminal,
    skills: ["Git", "GitHub", "VS Code", "Postman", "Notion"],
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
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
              <Icon aria-hidden="true" className="portfolio-skill-art" />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
