import { Code2, Database, Globe, Server, Terminal, Workflow } from 'lucide-react';

const skillCategories = [
  { title: 'Sistemas web', icon: Globe, skills: ['TypeScript', 'React', 'Angular', 'Astro', 'Tailwind CSS'] },
  { title: 'Backend y APIs', icon: Server, skills: ['Java', 'Spring Boot', 'NestJS', 'Fastify', 'REST', 'Socket.IO'] },
  { title: 'Desarrollo móvil', icon: Code2, skills: ['Flutter', 'Dart', 'Android', 'ML Kit', 'SQLite'] },
  { title: 'ERP y datos', icon: Database, skills: ['Odoo', 'Python', 'OWL', 'PostgreSQL', 'MariaDB', 'MySQL', 'SQL Server'] },
  { title: 'Integraciones y automatización', icon: Workflow, skills: ['Webhooks', 'n8n', 'Facturación electrónica', 'Integración de APIs'] },
  { title: 'Infraestructura y herramientas', icon: Terminal, skills: ['Git', 'Docker', 'Linux', 'AWS'] },
];

export default function Skills() {
  return (
    <section id="skills" data-depth="-88" className="scroll-mt-20 bg-gray-50 py-16 md:py-20">
      <div className="container mx-auto px-6">
        <div className="chapter-title">
          <small>04 / Tecnologías</small>
          <h2>Habilidades técnicas</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map(({ title, icon: Icon, skills }) => (
            <article key={title} className="rounded-xl border border-gray-100 bg-white p-6 shadow-md">
              <h3 className="mb-4 flex items-center gap-3 text-lg font-bold text-gray-900">
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-indigo-700" />
                {title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li key={skill} className="rounded-full bg-indigo-50 px-3 py-1 text-sm text-indigo-800">{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
