import { useState, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useBag, removeFromBag } from '../hooks/useBag';
import { INSTRUMENTS, formatPrice } from '../data';
import luthierImg from '../assets/images/luthier-carving.webp';
import rosinImg from '../assets/images/rosin-dust.webp';
import ribsImg from '../assets/images/violin-ribs.webp';

function Shell({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <div className="bg-white min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 w-full max-w-3xl mx-auto px-6 sm:px-8 pt-32 pb-20">
        <p className="t-label mb-4">{label}</p>
        <h1 className="t-display mb-10">{title}</h1>
        {children}
      </main>
      <Footer />
    </div>
  );
}

function Sections({ items }: { items: [string, string][] }) {
  return items.map(([heading, text]) => (
    <section key={heading} className="py-6 border-t border-gray-200">
      <h2 className="t-subhead mb-2">{heading}</h2>
      <p className="t-body">{text}</p>
    </section>
  ));
}

const Photo = ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} className="w-full h-72 object-cover mb-10" />;

export const BowsPage = () => (
  <Shell label="Bows" title="The other half of the sound">
    <Photo src={rosinImg} alt="Rosin dust on violin strings" />
    <Sections items={[
      ['Student carbon fibre', 'Light on the budget and stable in changing weather. A sensible first bow. From £90.'],
      ['Conservatory pernambuco', 'Traditional Brazilian wood with a lively spring, chosen for balance at the tip. From £650.'],
      ['Master octagonal', 'A stiffer eight-sided stick for players who want precision in spiccato and weight in long strokes. From £2,400.'],
    ]} />
    <Link to="/inquire" className="btn-primary mt-8">Ask about bows</Link>
  </Shell>
);

export const WorkshopPage = () => (
  <Shell label="The Workshop" title="Made slowly, by hand">
    <Photo src={luthierImg} alt="Luthier carving a violin bridge" />
    <Sections items={[
      ['1. Tonewood', 'Spruce for the top, maple for the back and ribs, left to season before anyone touches it with a tool.'],
      ['2. Carving', 'Plates are graduated by hand and checked by flexing and tapping until they answer evenly.'],
      ['3. Varnish', 'Thin coats, each left to cure, so the colour deepens without choking the wood.'],
      ['4. Set-up', 'Soundpost, bridge and strings are fitted to the instrument, then adjusted after it has been played in.'],
    ]} />
  </Shell>
);

export const PackagingPage = () => (
  <Shell label="Packaging" title="Arrives ready to play">
    <Photo src={ribsImg} alt="Violin ribs in close up" />
    <Sections items={[
      ['Fitted hard case', 'Suspension padding holds the body clear of the shell, with a neck restraint and bow holders.'],
      ['Climate care', 'A humidity pack travels with the violin. Let the closed case reach room temperature before opening it.'],
      ['Safe transit', 'Strings are slightly slackened and the bridge protected. Tune up gradually, checking the bridge stays upright.'],
    ]} />
  </Shell>
);

export const AboutPage = () => (
  <Shell label="About Us" title="Old craft, new players">
    <Sections items={[
      ['What we do', 'Stradivarius Modern is a concept violin house: instruments for students and soloists, inspired by the Cremonese tradition.'],
      ['Try before you decide', 'You cannot judge a violin in five minutes, which is why the idea is built around a 30-day trial at home.'],
      ['A note on names', 'Replica and tribute models refer to historic patterns. They are not antique instruments or works of Antonio Stradivari.'],
    ]} />
    <Link to="/collection" className="btn-primary mt-8">See the violins</Link>
  </Shell>
);

export function InquirePage() {
  const [params] = useSearchParams();
  const chosen = INSTRUMENTS.find((i) => i.id === Number(params.get('instrument')));
  const [sent, setSent] = useState(false);
  const field = 'w-full border border-gray-300 px-4 py-3 mt-2 mb-5 text-sm';

  return (
    <Shell label="Inquire" title="Ask us anything">
      {sent ? (
        <p className="t-subhead" role="status">Thank you. This is a concept site, so your message was not sent or stored.</p>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <label className="t-label block">Name<input required className={field} autoComplete="name" /></label>
          <label className="t-label block">Email<input required type="email" className={field} autoComplete="email" /></label>
          <label className="t-label block">Message
            <textarea required rows={5} className={field} defaultValue={chosen ? `I'd like to know more about the ${chosen.name}.` : ''} />
          </label>
          <button className="btn-primary">Send inquiry</button>
          <p className="t-body text-sm mt-4">Demo form: nothing you type leaves your browser.</p>
        </form>
      )}
    </Shell>
  );
}

export function BagPage() {
  const items = useBag();
  const rows = items.map((b, index) => ({ ...b, index, item: INSTRUMENTS.find((i) => i.id === b.id) }));
  const total = rows.reduce((sum, r) => sum + (r.item?.price ?? 0), 0);

  return (
    <Shell label="Your bag" title={rows.length ? 'Your selection' : 'Your bag is empty'}>
      {rows.map((r) => r.item && (
        <div key={r.index} className="flex items-center gap-4 py-4 border-t border-gray-200">
          <img src={r.item.fullImg} alt="" className="w-16 h-20 object-cover" />
          <div className="flex-1">
            <Link to={`/collection/${r.id}`} className="font-serif text-lg">{r.item.name}</Link>
            <p className="t-body text-sm">Size {r.size} · {formatPrice(r.item.price)}</p>
          </div>
          <button className="text-xs uppercase underline" onClick={() => removeFromBag(r.index)}>Remove</button>
        </div>
      ))}
      {rows.length > 0 ? (
        <>
          <p className="t-subhead py-6 border-t border-gray-200">Total {formatPrice(total)}</p>
          <Link to="/inquire" className="btn-primary">Request a home trial</Link>
        </>
      ) : <Link to="/collection" className="btn-primary">Browse violins</Link>}
    </Shell>
  );
}

export const NotFoundPage = () => (
  <Shell label="404" title="That page is out of tune">
    <Link to="/" className="btn-primary">Back home</Link>
  </Shell>
);
