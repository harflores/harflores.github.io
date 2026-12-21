import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { BatteryFull, CheckCircle2, ScanLine, Signal, X } from 'lucide-react';
import './scanner.css';

const cards = [
  { name: 'Elena Soto', role: 'Diseñadora', company: 'Estudio Cumbre', phone: '+1 202 555 0142', email: 'elena@example.com' },
  { name: 'Tomás Vera', role: 'Jefe de proyectos', company: 'Río Digital', phone: '+1 202 555 0187', email: 'tomas@example.org' },
];
const labels = { name: 'Nombre', role: 'Cargo', company: 'Empresa', phone: 'Teléfono', email: 'Correo' };
type Contact = typeof cards[number];
type Page = 'camera' | 'reading' | 'review' | 'book';

export default function ScannerDemo() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [page, setPage] = useState<Page>('camera');
  const [index, setIndex] = useState(0);
  const [draft, setDraft] = useState(cards[0]);
  const [book, setBook] = useState<Contact[]>([]);
  const [saved, setSaved] = useState(false);
  const card = cards[index];
  const reading = page === 'reading';
  const matches = (contact: Contact) => contact.email.toLowerCase() === draft.email.trim().toLowerCase();

  useEffect(() => {
    if (!reading) return;
    const timer = window.setTimeout(() => {
      setDraft(card);
      setPage('review');
    }, 1450);
    return () => window.clearTimeout(timer);
  }, [reading, card]);

  useEffect(() => {
    if (dialog.current?.open) {
      dialog.current.scrollTop = 0;
      dialog.current.focus();
    }
  }, [page]);

  return <>
    <button className="primary mt-6 self-start" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      <ScanLine size={19}/> Probar escáner
    </button>
    {createPortal(
      <dialog ref={dialog} className="odepa-phone scan-phone" aria-labelledby="scan-title" onClose={() => {
        setPage('camera'); setIndex(0); setSaved(false); setDraft(cards[0]);
      }}>
        <div className="op-top">
          <div className="op-status" aria-hidden="true">9:41 <i/><span><Signal size={15}/><BatteryFull size={17}/></span></div>
          <div className="op-line">
            <div><h2 id="scan-title">Tarjetas</h2><p>Demo · Reconocimiento simulado</p></div>
            <button aria-label="Cerrar escáner" onClick={() => dialog.current?.close()}><X/></button>
          </div>
        </div>
        <div className="scan-body">
          {(page === 'camera' || reading) && <>
            <div className="scan-view">
              <div className="scan-card">
                <small>{card.company}</small><strong>{card.name}</strong>
                <p>{card.role}</p><p>{card.phone}</p><p>{card.email}</p>
                {reading && <i aria-hidden="true"/>}
              </div>
            </div>
            <p role="status">{reading ? 'Reconociendo los datos…' : 'Elige una tarjeta de ejemplo'}</p>
            <div className="scan-options">{cards.map((c,i) =>
              <button key={c.email} disabled={reading} aria-pressed={index === i} onClick={() => setIndex(i)}>{c.name}</button>)}</div>
            <button className="primary" disabled={reading} onClick={() => setPage('reading')}><ScanLine size={20}/> Escanear tarjeta</button>
            <button disabled={reading} onClick={() => setPage('book')}>Ver agenda ({book.length})</button>
          </>}
          {page === 'review' && <form autoComplete="off" onSubmit={e => {
            e.preventDefault();
            const contact = {name:draft.name.trim(), role:draft.role.trim(), company:draft.company.trim(), phone:draft.phone.trim(), email:draft.email.trim()};
            setBook([contact, ...book.filter(c => !matches(c))]);
            setSaved(true);
            setPage('book');
          }}>
            <h3>Revisa los datos reconocidos</h3>
            {(Object.keys(labels) as (keyof Contact)[]).map(key =>
              <label key={key}>{labels[key]}
                <input required maxLength={70} type={key === 'email' ? 'email' : key === 'phone' ? 'tel' : 'text'}
                  pattern={key === 'phone' ? '[+0-9 ]*[0-9][0-9 ]{5,}' : '.*[^ ].*'}
                  value={draft[key]} onChange={e => setDraft({...draft, [key]: e.target.value})}/>
              </label>)}
            <button className="primary" type="submit">{book.some(matches) ? 'Actualizar contacto' : 'Guardar contacto'}</button>
            <button type="button" onClick={() => setPage('camera')}>Volver al escáner</button>
          </form>}
          {page === 'book' && <>
            <h3>Agenda de prueba ({book.length})</h3>
            {saved && <p role="status"><CheckCircle2 size={18}/> Contacto guardado</p>}
            {!book.length && <p>Aún no hay contactos.</p>}
            {book.map(c => <div className="scan-entry" key={c.email}>
              <strong>{c.name}</strong><p>{c.role} · {c.company}</p><p>{c.phone}</p><p>{c.email}</p>
              <button onClick={() => { setBook(book.filter(item => item !== c)); setSaved(false); }}>Eliminar de la agenda</button>
            </div>)}
            <button className="primary" onClick={() => { setIndex((index+1)%cards.length); setSaved(false); setPage('camera'); }}>Escanear otra tarjeta</button>
          </>}
          <p className="op-note">Usa datos ficticios. La agenda se borra al recargar la página.</p>
        </div>
      </dialog>, document.body)}
  </>;
}
