// Adapted from the production hero: media are supplied as props.
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
export default function Hero({ imageSrc, logoSrc }) {
 return <section className="jewel-home-hero"><img className="jewel-hero-image" src={imageSrc} alt="" aria-hidden="true" width="1600" height="900" loading="eager" decoding="async" /><div className="jewel-home-hero-content"><div className="jewel-overline">NE BUDI KAO DRUGE</div><h1>Budi<br /><span>Unikatna.</span></h1><p>Za one koje ne prate trendove,<br />već ih stvaraju</p><Link className="jewel-primary-link" to="/ponuda-rucno-radjen-nakit">Istraži našu ponudu<ArrowUpRight size={20} /></Link><a className="jewel-hero-about" href="#o-nama">O nama ↓</a></div><Link className="jewel-hero-logo" to="/ponuda-rucno-radjen-nakit" aria-label="Pogledaj ponudu Budi Unikatna"><img src={logoSrc} alt="Budi Unikatna" width="240" height="240" loading="eager" decoding="async" /></Link><div className="jewel-hero-bottom"><span>RUČNO RAĐENI NAKIT</span><span>AUTENTIČNOST U SVAKOM KOMADU</span></div></section>;
}
