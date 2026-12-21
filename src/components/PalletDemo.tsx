import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, CheckCircle2, Layers, X } from 'lucide-react';
import './pallet.css';

// Selección del catálogo público de palletstore.cl. Medidas en mm y cargas en kg.
const models = [
  { name: '750-4 · Estándar N.º 1', size: '1200 × 1000 × 138', entries: 4, dynamic: 850, fixed: 2100, use: 'Nacional', nimf: true },
  { name: '850-4 · Estándar N.º 2', size: '1200 × 1000 × 138', entries: 4, dynamic: 850, fixed: 2900, use: 'Nacional y exportación', nimf: true },
  { name: 'Americano N.º 4', size: '1000 × 1200 × 150', entries: 4, dynamic: 2500, fixed: 5000, use: 'Nacional', nimf: false },
  { name: 'Estándar N.º 6 · P06', size: '1000 × 1200 × 150', entries: 4, dynamic: 1000, fixed: 3100, use: 'Nacional', nimf: false },
  { name: 'N.º 7 HD Travesaño', size: '1200 × 1200 × 130', entries: 2, dynamic: 1400, fixed: 3000, use: 'Nacional, rack y tambores', nimf: false },
];
const kg = (value: number) => value.toLocaleString('es-CL') + ' kg';

export default function PalletDemo() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [model, select] = useState(models[0]);
  const [filter, setFilter] = useState(0);
  const [step, setStep] = useState(0);
  const [units, setUnits] = useState('50');
  const [city, setCity] = useState('Curicó');
  const [treated, setTreated] = useState(false);

  function reset() {
    select(models[0]);
    setFilter(0);
    setUnits('50');
    setCity('Curicó');
    setTreated(false);
    setStep(0);
  }
  function go(next: number) {
    setStep(next);
    dialog.current?.scrollTo(0, 0);
    dialog.current?.focus();
  }
  return <>
    <button className="primary mt-6 self-start" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      <Layers size={18}/> Explorar catálogo
    </button>
    {createPortal(
      <dialog ref={dialog} className="ps-demo" aria-labelledby="ps-title" onClose={reset}>
        <div className="ps-banner">
          <button aria-label="Cerrar catálogo" onClick={() => dialog.current?.close()}><X/></button>
          <small>PALLET STORE / DEMO</small>
          <h2 id="ps-title" aria-live="polite">{['Catálogo de pallets', 'Solicitar cotización', 'Solicitud simulada'][step]}</h2>
        </div>
        <div className="ps-content">
          {step === 0 && <div>
            <div className="ps-filters" role="group" aria-label="Filtrar por entradas">
              {[0, 2, 4].map(n => <button key={n} aria-pressed={filter === n} onClick={() => {
                setFilter(n);
                if (n && model.entries !== n) {
                  select(models.find(item => item.entries === n)!);
                  setTreated(false);
                }
              }}>{n ? n + ' entradas' : 'Todos'}</button>)}
            </div>
            <div className="ps-models" role="group" aria-label="Modelos">
              {models.filter(item => !filter || item.entries === filter).map(item =>
                <button key={item.name} aria-pressed={model === item} onClick={() => {
                  select(item);
                  if (model !== item) setTreated(false);
                }}>{item.name}</button>)}
            </div>
          </div>}
          <div className="ps-spec" aria-live="polite">
            <small>Pino radiata · {model.entries} entradas</small>
            <h3>{model.name}</h3>
            <p>{model.size} mm</p>
            <div className="ps-loads">
              <div>Dinámica<b>{kg(model.dynamic)}</b></div>
              <div>Estática<b>{kg(model.fixed)}</b></div>
            </div>
            <p>Uso recomendado · {model.use}</p>
            <p>NIMF 15 · {model.nimf ? 'Opcional' : 'No disponible'}</p>
            <small>Capacidades sujetas a distribución de carga, condiciones de uso y validación técnica.</small>
          </div>
          {step === 1 && <form id="ps-request" onSubmit={e => { e.preventDefault(); go(2); }}>
            <label>Cantidad de pallets
              <input type="number" required min="1" max="99999" step="1" value={units} onChange={e => setUnits(e.target.value)}/>
            </label>
            <label>Destino de ejemplo
              <select value={city} onChange={e => setCity(e.target.value)}>
                {['Curicó','Talca','Santiago','Concepción','Valparaíso'].map(place => <option key={place}>{place}</option>)}
              </select>
            </label>
            {model.nimf && <label className="ps-check"><input type="checkbox" checked={treated} onChange={e => setTreated(e.target.checked)}/> Solicitar tratamiento NIMF 15</label>}
          </form>}
          {step === 2 && <div className="ps-receipt">
            <CheckCircle2 size={32}/>
            <h3>Resumen de cotización</h3>
            <p>{model.name}</p>
            <p>{Number(units).toLocaleString('es-CL')} {Number(units) === 1 ? 'pallet' : 'pallets'} · {city}</p>
            <p>{treated ? 'Con tratamiento NIMF 15' : 'Sin tratamiento NIMF 15'}</p>
            <strong>Simulación terminada. No se envió la solicitud.</strong>
          </div>}
        </div>
        <div className="ps-bottom">
          <small>Demo local sin envíos · <a target="_blank" rel="noopener noreferrer" href="https://palletstore.cl/">Catálogo original ↗</a></small>
          <div>
            {step > 0 && <button onClick={() => go(step-1)}>{step === 2 ? 'Editar' : 'Volver'}</button>}
            {step === 1 ? <button key="submit" className="primary" type="submit" form="ps-request">Simular solicitud <ArrowRight size={16}/></button>
              : <button key="navigate" type="button" className="primary" onClick={() => step === 0 ? go(1) : reset()}>
                {step === 0 ? 'Cotizar este modelo' : 'Nueva consulta'} <ArrowRight size={16}/>
              </button>}
          </div>
        </div>
      </dialog>, document.body)}
  </>;
}
