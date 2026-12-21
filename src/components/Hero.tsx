import { useState } from 'react';
import { ArrowRight, ChefHat, Bell, RotateCcw } from 'lucide-react';

const orders = [
  ['Recibido', 'Pedido enviado', 'Iniciar preparación'],
  ['En preparación', 'Cocina preparando', 'Marcar como listo'],
  ['Listo', 'Retirar en cocina', 'Reiniciar demo'],
];

function OrderDemo() {
  const [step, setStep] = useState(0);
  const [kitchen, hall, action] = orders[step];
  return (
    <aside className="order" aria-label="Simulación local de RestoApp">
      <div className="lens" aria-hidden="true" />
      <div className="flex justify-between items-center gap-2">
        <strong className="text-xl">RestoApp</strong><small>Demo simulada</small>
      </div>
      <div className="dish" aria-hidden="true" />
      <div aria-live="polite" aria-atomic="true">
        <div className="ticket">
          <div className="flex items-center gap-2"><ChefHat size={20}/> Cocina <span className="ml-auto">Mesa 04</span></div>
          <p className="my-4 text-lg font-semibold">2 × Hamburguesa casera</p>
          <div className="mb-2 rounded bg-slate-200"><div className="h-1 rounded bg-teal-600 transition-all duration-500" style={{width: (step+1)*100/3+'%'}} /></div>
          <b>{kitchen}</b>
        </div>
        <div className="wire" />
        <div className="ticket flex flex-wrap items-center gap-2"><Bell size={18}/> Salón <b key={step} className="ml-auto">{hall}</b></div>
      </div>
      <button className="primary mt-5 w-full" onClick={() => setStep((step+1)%orders.length)}>
        {action} {step===2 ? <RotateCcw size={17}/> : <ArrowRight size={17}/>}
      </button>
    </aside>
  );
}

export default function Hero() {
  return (
    <section id="about" className="intro reel">
      <div className="stage">
        <div className="opening">
          <small>Harold Flores Suazo · Ingeniero en Informática</small>
          <h1>Entiendo personas.<br/>Conecto tecnologías.<br/><span>Desarrollo soluciones.</span></h1>
          <p>Desarrollo sistemas con TypeScript y Java, aplicaciones móviles con Flutter y automatizaciones con Odoo y n8n.</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            <a className="primary" href="#projects">Explorar proyectos <ArrowRight size={18}/></a>
            <a href="#contact" className="font-semibold hover:underline">Hablemos ↗</a>
          </div>
          <a className="cue" href="#demo">Descubre cómo trabajo ↓</a>
        </div>
        <div className="scene-word" aria-hidden="true">RestoApp</div>
        <div className="final-shot">
          <div className="pitch">
            <small>RestoApp · Tiempo real</small>
            <h2>Una comanda. <br/>Dos equipos.</h2>
            <p>Cambia el estado del pedido en cocina y mira qué recibe el salón.</p>
            <a href="#projects">Ver todos los proyectos ↓</a>
          </div>
          <OrderDemo />
        </div>
      </div>
      <div id="demo" aria-hidden="true" />
    </section>
  );
}

const moments = [
  ['Comunicación', 'Claro Chile', 'Atendí consultas sobre telefonía y servicios del hogar. Aprendí a explicar una solución paso a paso y a capacitar a otras personas del equipo.'],
  ['Resolución de problemas', 'Censo 2024', 'Di soporte a los equipos de terreno. Cuando fallaba un dispositivo de captura, la prioridad era que la persona pudiera retomar la recolección de datos.'],
  ['Adaptabilidad', 'ODEPA', 'Al migrar aplicaciones de Ionic a Flutter tuve que aprender otra forma de construir interfaces y mantenerlas conectadas a los servicios de precios agrícolas.'],
  ['Colaboración', 'DANICH', 'Levanto requerimientos con distintas áreas, los convierto en historias de usuario y valido los cambios de Odoo con quienes van a utilizarlos.'],
];

export function People() {
  const [index, select] = useState(0);
  return (
    <section id="people" className="people" data-depth="90">
      <div className="container mx-auto grid gap-8 px-6 md:grid-cols-2">
        <div>
          <small>02 / Sobre mí</small>
          <h2 className="my-4 text-4xl font-bold">Más allá del código.</h2>
          <p className="mb-6 text-slate-300">De la atención al cliente al desarrollo de software, mi primera pregunta sigue siendo la misma. ¿Qué necesita resolver la persona que tengo delante?</p>
          <a href="#experience" className="underline underline-offset-4">Conocer mi trayectoria ↓</a>
        </div>
        <div>
          <div className="flex flex-wrap gap-2">{moments.map(([label],i)=>
            <button key={label} aria-pressed={i===index} onClick={()=>select(i)}>{label}</button>)}</div>
          <div aria-live="polite" className="mt-6"><small>{moments[index][1]}</small><p key={index} className="mt-2 text-lg">{moments[index][2]}</p></div>
        </div>
      </div>
    </section>
  );
}
