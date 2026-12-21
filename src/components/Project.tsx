import { ArrowUpRight, Code2, Github } from 'lucide-react';
import danichImage from '../assets/projects/danich.png';
import campobelloImage from '../assets/projects/campobello.png';
import orchard from '../assets/projects/newen2.jpg';
import kitchen from '../assets/projects/restoapp.jpg';
import market from '../assets/projects/odepa.jpg';
import warehouse from '../assets/projects/pallet-store.jpg';
import NewenDemo from './NewenDemo';
import OdepaDemo from './OdepaDemo';
import PalletDemo from './PalletDemo';
import ScannerDemo from './ScannerDemo';
import scanner from '../assets/projects/scanner.jpg';

interface ProjectCase {
  id: string;
  title: string;
  category: string;
  problem: string;
  contribution: string;
  technologies: string[];
  image?: string;
  cover?: string;
  note?: string;
  evidence?: { label: string; href: string; kind?: 'code' };
}

const featured: ProjectCase[] = [
  {
    id: 'newen2',
    cover: orchard,
    title: 'Newen al Sur · Newen2',
    category: 'Sistema de gestión',
    problem: 'Una cooperativa necesita gestionar la recepción de fruta, las entregas de sus socios y los pagos en un mismo lugar.',
    contribution: 'Desarrollé la versión actual del sistema, con módulos de recepción, socios, pagos y reportes, e integración de facturación electrónica.',
    technologies: ['TypeScript', 'React', 'Fastify', 'MariaDB'],
  },
  {
    id: 'restoapp',
    cover: kitchen,
    title: 'RestoApp',
    category: 'Full stack en tiempo real',
    problem: 'Salón, cocina y caja necesitan saber qué se pidió y en qué estado está cada comanda.',
    contribution: 'Desarrollé el flujo de mesas y comandas, con actualizaciones en tiempo real entre las áreas e impresión térmica.',
    technologies: ['TypeScript', 'React', 'NestJS', 'PostgreSQL', 'Socket.IO'],
  },
  {
    id: 'odepa',
    cover: market,
    title: '¿A Cuánto? · ODEPA',
    category: 'Desarrollo móvil',
    problem: 'Productores y consumidores necesitan comparar precios de frutas y hortalizas en mercados mayoristas de Chile.',
    contribution: 'Migré la app de Ionic a Flutter y trabajé en la actualización de los servicios Java con Spring Boot que alimentan las consultas de precios.',
    technologies: ['Flutter', 'Dart', 'Java', 'Spring Boot'],
    evidence: {
      label: 'Sobre la app en ODEPA',
      href: 'https://www.odepa.gob.cl/publicaciones/noticias/agro-en-la-prensa/a-cuanto-la-app-que-muestra-los-precios-de-frutas-y-hortalizas-en-diferentes-mercados-del-pais',
    },
  },
  {
    id: 'pallet-store',
    cover: warehouse,
    title: 'Pallet Store',
    category: 'Web comercial',
    problem: 'Los compradores necesitan revisar especificaciones de pallets y pedir una cotización desde el catálogo.',
    contribution: 'Implementé el catálogo técnico, el formulario de cotización con envío por correo y datos estructurados para buscadores.',
    technologies: ['Astro', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'ocr',
    cover: scanner,
    title: 'Escáner de tarjetas de contacto',
    category: 'Flutter y reconocimiento de texto',
    problem: 'Transcribir tarjetas de contacto a mano hace más lento el registro de datos.',
    contribution: 'Desarrollé la captura y lectura de las tarjetas con ML Kit, el almacenamiento de contactos sin conexión y su exportación a JSON.',
    technologies: ['Flutter', 'Dart', 'ML Kit', 'SQLite'],
    evidence: { label: 'Ver repositorio del escáner', href: 'https://github.com/harflores/danich_ocr_contact', kind: 'code' },
  },
];

const additional: ProjectCase[] = [
  {
    id: 'newen-api',
    title: 'Newen al Sur · API anterior',
    category: 'Antecedente de Newen2',
    problem: 'La versión anterior necesitaba consultar los datos de los cooperados.',
    contribution: 'Trabajé en la API de cooperados en Java, independiente de la versión actual.',
    technologies: ['Java', 'Spring Boot'],
    note: 'Respaldo propuesto · Diagrama de la API histórica con datos ficticios.',
  },
  {
    id: 'inventario',
    title: 'API de inventario',
    category: 'Backend Java',
    problem: 'Se necesita consultar la ficha de un equipo a partir de su número de inventario.',
    contribution: 'Implementé una API REST en Spring Boot para buscar equipos por su número de inventario.',
    technologies: ['Java', 'Spring Boot', 'Gradle', 'REST'],
    evidence: { label: 'Ver repositorio de la API', href: 'https://github.com/harflores/inventarioapi', kind: 'code' },
  },
];

const seo: ProjectCase[] = [
  {
    id: 'danich',
    title: 'Danich',
    category: 'SEO técnico',
    problem: 'Mejorar la visibilidad del sitio corporativo y medir el tráfico orgánico.',
    contribution: 'Trabajé en el posicionamiento orgánico, el rendimiento web y la medición con Google Analytics.',
    technologies: ['WordPress', 'SEO', 'Google Analytics'],
    image: danichImage,
    evidence: { label: 'Visitar sitio de Danich', href: 'https://danich.com/' },
  },
  {
    id: 'campobello',
    title: 'Campobello',
    category: 'SEO y analítica web',
    problem: 'Mejorar la presencia del sitio en buscadores y contar con métricas de visitas.',
    contribution: 'Apliqué mejoras de posicionamiento y configuré la medición con Google Analytics.',
    technologies: ['WordPress', 'SEO', 'Google Analytics'],
    image: campobelloImage,
    evidence: { label: 'Visitar sitio de Campobello', href: 'https://campobello.cl/' },
  },
];

function CaseCard({ project }: { project: ProjectCase }) {
  return (
    <article id={project.id} className="flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-md">
      {project.cover && (
        <div className="case-photo" data-depth="42">
          <img src={project.cover} alt="" loading="lazy" decoding="async" />
        </div>
      )}
      {project.image && (
        <img src={project.image} alt="" loading="lazy" className="h-40 w-full object-cover object-top" />
      )}
      <div className="flex h-full flex-col p-5 sm:p-6">
        <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-indigo-700">
          <Code2 aria-hidden="true" className="h-4 w-4 shrink-0" />
          {project.category}
        </p>
        <h4 className="mb-4 text-xl font-bold text-gray-900">{project.title}</h4>
        <dl className="space-y-3 text-sm leading-relaxed text-gray-700">
          <div>
            <dt className="font-semibold text-gray-900">Problema</dt>
            <dd>{project.problem}</dd>
          </div>
          <div>
            <dt className="font-semibold text-gray-900">Mi aporte</dt>
            <dd>{project.contribution}</dd>
          </div>
        </dl>
        {project.note && <p className="mt-4 text-sm text-gray-600">{project.note}</p>}
        <ul aria-label="Tecnologías" className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li key={tech} className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-800">{tech}</li>
          ))}
        </ul>
        {project.id === 'newen2' && <NewenDemo />}
        {project.id === 'odepa' && <OdepaDemo />}
        {project.id === 'pallet-store' && <PalletDemo />}
        {project.id === 'ocr' && <ScannerDemo />}
        {project.id === 'restoapp' && <a className="mt-5 font-semibold text-indigo-700" href="#demo">Probar la simulación local ↑</a>}
        {project.evidence && (
          <div className="mt-auto pt-5">
            <a href={project.evidence.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-indigo-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600">
              {project.evidence.kind === 'code' ? <Github aria-hidden="true" className="h-4 w-4 shrink-0" /> : <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />}
              {project.evidence.label}
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

export default function Project() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20 bg-gray-50 py-16 md:py-20">
      <div className="container mx-auto px-6">
        <div className="chapter-title">
          <small>01 / Proyectos</small>
          <h2 id="projects-title" className="mb-3 text-3xl font-bold text-gray-900 sm:text-4xl">Proyectos seleccionados</h2>
          <p className="text-lg text-gray-600">Sistemas de gestión, aplicaciones móviles y APIs. Cada caso explica el problema y mi aporte.</p>
        </div>
        <div className="space-y-12">
          <section aria-label="Casos destacados">
            <div className="showcase">
              {featured.map((project, index) => (
                <div className="sequence" key={project.id}>
                  <div className="frame">
                    <span className="frame-count" aria-hidden="true">0{index+1} / 0{featured.length}</span>
                    <CaseCard project={project} />
                  </div>
                </div>
              ))}
            </div>
          </section>
          <details><summary className="cursor-pointer text-lg font-semibold mb-6">Otros trabajos y antecedentes</summary><section aria-labelledby="additional-title">
            <h3 id="additional-title" className="mb-5 text-xl font-semibold text-gray-900">Más proyectos</h3>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {additional.map((project) => <CaseCard key={project.id} project={project} />)}
            </div>
          </section>
          <section className="mt-8" aria-labelledby="seo-title">
            <h3 id="seo-title" className="mb-5 text-xl font-semibold text-gray-900">SEO y analítica web</h3>
            <div className="grid gap-5 md:grid-cols-2">
              {seo.map((project) => <CaseCard key={project.id} project={project} />)}
            </div>
          </section></details>
        </div>
      </div>
    </section>
  );
}
