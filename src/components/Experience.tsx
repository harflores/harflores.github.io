import { Building2, Users, Phone, Settings, Sun} from 'lucide-react';

const experiences = [
  {
    title: 'Desarrollador Web y Sistemas',
    company: 'DANICH',
    period: 'Octubre 2024 – Presente',
    description: 'Diseño y desarrollo módulos de Odoo con Python, XML, OWL y PostgreSQL. Trabajo con usuarios de distintas áreas desde el levantamiento de requerimientos hasta las pruebas funcionales. Desarrollo APIs REST con Java y Spring Boot, aplicaciones Flutter y automatizaciones con n8n y webhooks. También administro accesos y licencias SaaS y participo en la adopción de Claude for Teams y GitHub Copilot.',
    icon: Settings,
    skills: ['Flutter', 'Java', 'Spring Boot', 'Odoo', 'n8n', 'Python', 'Scrum', 'SaaS']
  },
  {
    title: 'Gestor de soporte informático',
    company: 'Instituto Nacional de Estadísticas',
    period: '2024',
    description: 'Di soporte a los equipos del Censo 2024 en terreno y oficinas, desde la preparación de los dispositivos de captura hasta la resolución de incidencias durante la recolección.',
    icon: Building2,
    skills: ['Ofimática', 'Hardware', 'ITIL', 'Soporte en terreno']
  },
  {
    title: 'Analista de Diseño y Desarrollo de Sistemas',
    company: 'ODEPA',
    period: '2023 - 2024',
    description: 'Migré aplicaciones móviles de Ionic a Flutter y trabajé en servicios REST con Java y Spring Boot para la consulta de precios agrícolas. También desarrollé reportes web con Angular.',
    icon: Building2,
    skills: ['Spring Boot', 'Flutter', 'Angular', 'APIs Rest', 'Metodologías Ágiles']
  },
  {
    title: 'Gestor de Soporte Informático',
    company: 'Instituto Nacional de Estadísticas de Chile',
    period: '2022 - 2023',
    description: 'Gestión y mantenimiento de infraestructura tecnológica durante el Censo 2024. Soporte técnico y implementación de soluciones para dispositivos móviles y equipos de cómputo.',
    icon: Users,
    skills: ['Soporte Técnico', 'Gestión de Dispositivos', 'Resolución de Problemas', 'Documentación Técnica']
  }, {
    title: 'Freelance',
    company: 'Aramsasol SPA',
    period: '2019 - presente',
    description: 'Desarrollé soluciones web para comercio electrónico y una aplicación Flutter para estimar el consumo eléctrico por artefacto.',
    icon: Sun,
    skills: ['WordPress', 'WooCommerce', 'Transbank', 'MySQL', 'PHP', 'Flutter']
  },
  {
    title: 'Ejecutivo de Servicio al Cliente',
    company: 'Claro Chile S.A.',
    period: '2018 - 2022',
    description: 'Atención y soporte técnico para servicios móviles y hogar. Mejora de experiencia del cliente y capacitación de personal en políticas empresariales.',
    icon: Phone,
    skills: ['Atención al Cliente', 'Soporte Técnico', 'Capacitación', 'Resolución de Conflictos']
  }
];

export default function Experience() {
  return (
    <section id="experience" data-depth="125" className="scroll-mt-20 py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="career-title">
          <small>03 / Trayectoria</small>
          <h2>Experiencia profesional</h2>
          <a href="#skills">Explorar tecnologías ↓</a>
        </div>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-1/3">
                  <div className="flex items-center gap-3 mb-2">
                    <exp.icon className="h-6 w-6 text-indigo-600" />
                    <h3 className="text-xl font-bold text-gray-900">{exp.company}</h3>
                  </div>
                  <p className="text-indigo-600 font-medium">{exp.period}</p>
                  <p className="text-lg font-semibold mt-2">{exp.title}</p>
                </div>
                <div className="md:w-2/3">
                  <p className="text-gray-600 mb-4">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
