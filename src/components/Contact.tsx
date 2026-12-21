import { Mail, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" data-depth="100" className="scroll-mt-20 py-20 bg-white">
      <div className="container mx-auto px-6">
        <small>05 / Contacto</small>
        <div className="mx-auto max-w-2xl">
          <div>
            <h2>¿Tienes un proyecto en mente?</h2>
            <p className="text-gray-600 mb-8">
              Estoy disponible para proyectos freelance y oportunidades laborales.
              Contáctame para discutir cómo puedo ayudarte con tus necesidades de desarrollo.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-indigo-600" />
                <a href="mailto:harflores.cl@gmail.com" className="text-gray-600 hover:text-indigo-600">
                  harflores.cl@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-indigo-600" />
                <span className="text-gray-600">Curicó, Chile</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
