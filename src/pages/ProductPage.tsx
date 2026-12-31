import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { usePizzicato } from '../hooks/usePizzicato';
import { addToBag } from '../hooks/useBag';
import { INSTRUMENTS, formatPrice } from '../data';
import { NotFoundPage } from './InfoPages';

export function ProductPage() {
  const { id } = useParams();
  const item = INSTRUMENTS.find((i) => i.id === Number(id));
  // key resets the size, photo and "added" state when moving between instruments
  return item ? <Product key={item.id} item={item} /> : <NotFoundPage />;
}

function Product({ item }: { item: (typeof INSTRUMENTS)[number] }) {
  const { play } = usePizzicato();
  const [size, setSize] = useState('4/4');
  const [photo, setPhoto] = useState(item.fullImg);
  const [added, setAdded] = useState(false);

  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 sm:px-8 pt-28 pb-20 grid md:grid-cols-2 gap-12">
        <div>
          <img src={photo} alt={item.name} className="w-full aspect-[3/4] object-cover bg-[#F7F7F7]" />
          <div className="flex gap-3 mt-3">
            {[item.fullImg, item.detailImg].map((src, i) => (
              <button key={i} onClick={() => setPhoto(src)} className={`w-20 h-20 border ${photo === src ? 'border-black' : 'border-gray-200'}`}>
                <img src={src} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <Link to="/collection" className="t-label">← All violins</Link>
          <h1 className="t-display mt-4 mb-2">{item.name}</h1>
          <p className="t-subhead mb-6">{formatPrice(item.price)}</p>
          <p className="t-body mb-8">{item.blurb}</p>
          <dl className="grid grid-cols-2 gap-6 mb-8 text-sm">
            {[['Level', item.level], ['Character', item.character], ['Style', item.origin], ['Trial', '30 days at home']].map(([k, v]) => (
              <div key={k}><dt className="t-label">{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <p className="t-label mb-3">Size</p>
          <div className="flex gap-2 mb-6">
            {['4/4', '3/4', '1/2'].map((s) => (
              <button key={s} onClick={() => { play(); setSize(s); setAdded(false); }} className={size === s ? 'btn-primary' : 'btn-outline'}>{s}</button>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="btn-primary" onClick={() => { play(); addToBag({ id: item.id, size }); setAdded(true); }}>Add to bag</button>
            <Link className="btn-outline" to={`/inquire?instrument=${item.id}`}>Ask about this violin</Link>
          </div>
          {added && <p className="t-body mt-4" role="status">Added. <Link to="/bag" className="underline text-black">View bag</Link></p>}
        </div>
      </main>
      <Footer />
    </div>
  );
}
