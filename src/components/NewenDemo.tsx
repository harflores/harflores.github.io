import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, CheckCircle2, Play, X } from 'lucide-react';
import './newen.css';

const stages = ['Recepción', 'Pesaje', 'Liquidación', 'Comprobante'];
const initial = { member: 'Socio 024', trays: '12', gross: '42', tare: '500', rate: '2500' };
const money = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' });
const kg = (grams: number) => (grams / 1000).toLocaleString('es-CL', { maximumFractionDigits: 3 }) + ' kg';

export default function NewenDemo() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(0);
  const [data, setData] = useState(initial);
  const change = (field: keyof typeof initial, value: string) => setData({ ...data, [field]: value });
  const gross = Math.round(Number(data.gross) * 1000);
  const tare = Number(data.trays) * Number(data.tare);
  const net = gross - tare;
  const total = Math.round(net * Number(data.rate) / 1000);
  const paid = step === 3;

  function go(next: number) {
    setStep(next);
    dialog.current?.scrollTo(0, 0);
    dialog.current?.focus();
  }

  function field(key: Exclude<keyof typeof initial, 'member'>, label: string, max: number, unit = 1) {
    return <label>{label}
      <input required type="number" min={unit} max={max} step={unit}
        value={data[key]} onChange={e => change(key, e.target.value)} />
    </label>;
  }

  return <>
    <button type="button" className="primary mt-6 self-start" aria-haspopup="dialog"
      onClick={() => dialog.current?.showModal()}>
      <Play size={16} /> Probar demo de recepción
    </button>
    {createPortal(
      <dialog className="newen" ref={dialog} aria-labelledby="newen-title"
        onClose={() => { setStep(0); setData(initial); }}>
        <div className="nw-photo">
          <button type="button" aria-label="Cerrar demo" onClick={() => dialog.current?.close()}><X /></button>
          <small>Newen al Sur · Demo interactiva</small>
          <h2 id="newen-title">Frambuesas Meeker</h2>
        </div>
        <form onSubmit={event => {
          event.preventDefault();
          if (step === 1 && net <= 0) return;
          if (paid) setData(initial);
          go((step + 1) % stages.length);
        }}>
          <ol aria-label="Avance de la entrega">{stages.map((name, i) =>
            <li key={name} aria-current={step === i ? 'step' : undefined} className={i <= step ? 'done' : ''}>{name}</li>
          )}</ol>
          <div key={step} className="nw-step">
            <h3 aria-live="polite">{['Registrar entrega', 'Descontar las bandejas', 'Revisar liquidación', 'Pago simulado'][step]}</h3>
            {step === 0 ? <>
              <label>Socio que entrega
                <select value={data.member} onChange={e => change('member', e.target.value)}>
                  {['Socio 024', 'Socio 037', 'Socio 052'].map(name => <option key={name}>{name}</option>)}
                </select>
              </label>
              {field('trays', 'Cantidad de bandejas', 999)}
            </> : <p>{data.member} · {data.trays} {data.trays === '1' ? 'bandeja' : 'bandejas'} de frambuesas Meeker</p>}
            {step === 1 && <>
              {field('gross', 'Peso bruto total (kg)', 9999, 0.001)}
              {field('tare', 'Peso de cada bandeja vacía (g)', 5000)}
              {net <= 0 && <p role="alert">El peso bruto debe superar el peso de las bandejas.</p>}
            </>}
            {step === 2 && field('rate', 'Precio por kilo (CLP)', 1000000)}
            {step > 0 && <dl aria-live="polite">
              <div><dt>Peso bruto</dt><dd>{kg(gross)}</dd></div>
              <div><dt>Tara total</dt><dd>− {kg(tare)}</dd></div>
              <div><dt>Fruta neta</dt><dd>{net > 0 ? kg(net) : '—'}</dd></div>
              {step > 1 && <>
                <div><dt>Precio por kilo</dt><dd>{money.format(Number(data.rate))}</dd></div>
                <div><dt>{paid ? 'Pago simulado' : 'Total a pagar'}</dt><dd>{total > 0 ? money.format(total) : '—'} CLP</dd></div>
              </>}
            </dl>}
            {paid && <p className="nw-paid"><CheckCircle2 size={20}/> Entrega liquidada · Saldo pendiente $0</p>}
          </div>
          <p className="nw-note">Datos ficticios. La simulación no registra entregas ni transfiere dinero.</p>
          <div className="nw-actions">
            {step > 0 && !paid && <button type="button" onClick={() => go(step - 1)}>Volver</button>}
            <button className="primary" type="submit" disabled={step === 1 && net <= 0}>
              {['Registrar y pesar', 'Calcular pago', 'Simular pago al socio', 'Nueva entrega'][step]} <ArrowRight size={17}/>
            </button>
          </div>
        </form>
      </dialog>, document.body)}
  </>;
}
