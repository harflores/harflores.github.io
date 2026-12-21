import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { BatteryFull, Smartphone, Signal, X, SlidersHorizontal } from 'lucide-react';
import './odepa.css';

const markets = ['Lo Valledor', 'Vega Central', 'Macroferia de Talca', 'Vega Monumental'];
// Fictional CLP/kg in the same order as markets. No external price feed.
const produce = [
  { name: 'Manzana', icon: '🍎', prices: [920, 1050, 780, 990] },
  { name: 'Pera', icon: '🍐', prices: [1080, 960, 890, 1140] },
  { name: 'Naranja', icon: '🍊', prices: [720, 840, 920, 870] },
  { name: 'Tomate', icon: '🍅', prices: [1350, 1180, 1290, 1480] },
  { name: 'Zanahoria', icon: '🥕', prices: [650, 710, 630, 580] },
  { name: 'Papa', icon: '🥔', prices: [830, 890, 760, 690] },
];
const pesos = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' });

export default function OdepaDemo() {
  const phone = useRef<HTMLDialogElement>(null);
  const [product, choose] = useState(produce[0]);
  const [selected, select] = useState(markets);
  const [editing, edit] = useState(false);
  const fruit = produce.indexOf(product) < 3;
  const ranking = markets.map((name, i) => ({ name, price: product.prices[i] }))
    .filter(item => selected.includes(item.name)).sort((a,b) => a.price - b.price);
  const min = ranking[0].price;
  const max = ranking[ranking.length - 1].price;

  return <>
    <button type="button" className="primary mt-6 self-start" aria-haspopup="dialog"
      onClick={() => phone.current?.showModal()}>
      <Smartphone size={18}/> Comparar precios
    </button>
    {createPortal(
      <dialog ref={phone} className="odepa-phone" aria-labelledby="odepa-name"
        onClose={() => { edit(false); choose(produce[0]); select(markets); }}>
        <div className="op-top">
          <div className="op-status" aria-hidden="true">9:41 <i/><span><Signal size={15}/><BatteryFull size={17}/></span></div>
          <div className="op-line">
            <div><h2 id="odepa-name">¿A Cuánto?</h2><p>ODEPA · Demo con precios ficticios</p></div>
            <button aria-label="Cerrar comparador" onClick={() => phone.current?.close()}><X size={21}/></button>
          </div>
        </div>
        <div className="op-panel">
          <div className="op-switch" role="group" aria-label="Categoría">
            {['Frutas', 'Hortalizas'].map((label,i) =>
              <button key={label} aria-pressed={fruit === (i === 0)}
                onClick={() => { if (fruit !== (i === 0)) choose(produce[i*3]); }}>{label}</button>)}
          </div>
          <div className="op-items" role="group" aria-label="Producto">
            {produce.slice(fruit ? 0 : 3, fruit ? 3 : 6).map(item =>
              <button key={item.name} aria-pressed={item === product} onClick={() => choose(item)}>
                <span aria-hidden="true">{item.icon}</span>{item.name}
              </button>)}
          </div>
          <div className="op-line">
            <strong>Precios por kg</strong>
            <button className="op-filter" aria-expanded={editing} onClick={() => edit(!editing)}>
              <SlidersHorizontal size={15}/>{editing ? 'Listo' : 'Mercados (' + selected.length + ')'}
            </button>
          </div>
          {editing && <fieldset>
            <legend>Elige al menos dos mercados</legend>
            {markets.map(name => <label key={name}>
              <input type="checkbox" checked={selected.includes(name)}
                disabled={selected.length === 2 && selected.includes(name)}
                onChange={e => select(e.target.checked ? [...selected, name] : selected.filter(m => m !== name))}/>
              {name}
            </label>)}
          </fieldset>}
          <div aria-live="polite" aria-atomic="true">
            <ol aria-label={product.name + ' en pesos chilenos por kilo'}>
              {ranking.map(({name,price}) => <li key={name}>
                <div className="op-line"><span>{name}</span><b>{pesos.format(price)}</b></div>
                <div className="op-bar"><div style={{width: (price / max * 100) + '%'}}/></div>
              </li>)}
            </ol>
            <div className="op-result">
              <strong>Menor precio · {ranking[0].name}</strong>
              <p>{pesos.format(max-min)} menos por kg que en {ranking[ranking.length-1].name}.</p>
            </div>
          </div>
          <p className="op-note">Valores en CLP · Simulación sin datos en vivo</p>
        </div>
      </dialog>, document.body)}
  </>;
}
