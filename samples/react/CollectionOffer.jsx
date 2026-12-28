// Adapted from the production offer; images maps asset keys to resized image URLs.
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

import { collection } from './collections.js';
export default function CollectionOffer({ images }) {
 return <main className="jewel-offer">
  <section className="jewel-offer-intro"><div className="jewel-overline">BUDI UNIKATNA / NAŠA PONUDA</div><h1>Naša ponuda<span>Detalji koji govore o tebi.</span></h1><div className="jewel-offer-description">
   <p>U našoj ponudi nalazi se <strong>ručno rađeni nakit</strong>, pažljivo izrađen od najfinijih materijala: <strong>hirurškog čelika</strong>, <strong>češkog kristala</strong>, <strong>staklenih</strong> i <strong>akrilnih perli</strong>, <strong>prirodnih bisera</strong>, <strong>poludragog kamenja</strong>, kao i privezaka od <strong>sedefa</strong>, <strong>keramike</strong>, <strong>stakla</strong> i <strong>kristala</strong>, uz detalje od hirurškog čelika sa pozlatom.</p>
   <p>Sve <strong>kopče</strong> i <strong>lančići</strong> napravljeni su od <strong>hirurškog čelika</strong> – materijala koji je izuzetno <strong>trajan</strong>, <strong>otporan</strong> na koroziju i <strong>nežan</strong> prema koži, idealan za svakodnevno nošenje i one sa osetljivom kožom.</p>
   <p>Svaki naš komad nosi priču o ljubavi prema detaljima, dizajniran da bude <strong>unikatan</strong>, <strong>moderan</strong> i prilagođen <strong>Vašem stilu</strong>!</p>
  </div><a className="jewel-explore" href="#kolekcije">ISTRAŽI KOLEKCIJE <span>↓</span></a></section>
  <section id="kolekcije" className="jewel-collections"><div className="jewel-section-heading"><span className="jewel-overline">JEDINSTVENOST U SVAKOM DETALJU</span><span className="jewel-overline">01 — 05</span></div><div className="jewel-collection-grid">{collection.map((item, index) => <article className="jewel-collection" key={item.title}>
   {item.link ? <Link to={item.link} className="jewel-collection-image"><img src={images[item.image]} alt={`Budi Unikatna — ${item.title}`} loading="lazy" /><span className="jewel-image-action">Pogledaj galeriju<ArrowUpRight size={19} /></span></Link> : <div className="jewel-collection-image"><img src={images[item.image]} alt="Najava novih komada nakita Budi Unikatna" loading="lazy" /></div>}
   <div className="jewel-collection-title"><span className="jewel-overline">0{index + 1}</span><h2>{item.title}</h2>{item.link && <Link to={item.link} aria-label={`Pogledaj ${item.title.toLowerCase()}`}><ArrowUpRight size={24} /></Link>}</div><p>{item.text}</p>
  </article>)}</div></section>
 </main>;
}
