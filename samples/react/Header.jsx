// Adapted from the production navigation: external URLs are supplied as props.
import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Instagram, Menu, X, ArrowUpRight } from 'lucide-react';

const links = [['/', 'Početna'], ['/ponuda-rucno-radjen-nakit', 'Ponuda'], ['/galerija', 'Galerija'], ['/kontakt-rucno-radjen-nakit', 'Kontakt']];
const categories = [['/ogrlice', 'Ogrlice'], ['/narukvice-i-nanogice', 'Narukvice i nanogice'], ['/mindjuse', 'Minđuše']];
export default function Header({ logoSrc, instagram }) {
 const [open, setOpen] = useState(false);
 const location = useLocation();
 return <header className="jewel-header">
  <div className="jewel-announcement">Ručno rađeno. Pažljivo odabrano. Samo tvoje.</div>
  <div className="jewel-nav">
   <Link to="/" className="jewel-brand" aria-label="Budi Unikatna — početna" onClick={() => setOpen(false)}>
    <img src={logoSrc} alt="Budi Unikatna" width="96" height="96" decoding="async" />
    <span>BUDI UNIKATNA<small>NAKIT SA LIČNIM PEČATOM</small></span>
   </Link>
   <nav className="jewel-desktop-nav" aria-label="Glavna navigacija">{links.map(([href, label]) => <div className="jewel-nav-item" key={href}>
    <NavLink to={href} end={href === '/'} className={({ isActive }) => isActive || (href === '/galerija' && categories.some(([path]) => path === location.pathname)) ? 'selected' : ''}>{label}</NavLink>
    {label === 'Galerija' && <div className="jewel-dropdown">{categories.map(([path, name]) => <Link key={path} to={path}>{name}<ArrowUpRight size={15} /></Link>)}</div>}
   </div>)}</nav>
   <a href={instagram} target="_blank" rel="noopener noreferrer" className="jewel-instagram" aria-label="Budi Unikatna na Instagramu"><Instagram size={19} /><span>Instagram</span><ArrowUpRight size={15} /></a>
   <button className="jewel-menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="jewel-mobile-nav" aria-label={open ? 'Zatvori meni' : 'Otvori meni'}>{open ? <X /> : <Menu />}</button>
  </div>
  {open && <nav id="jewel-mobile-nav" className="jewel-mobile-nav" aria-label="Mobilna navigacija">{links.map(([href, name]) => <React.Fragment key={href}><NavLink to={href} end={href === '/'} onClick={() => setOpen(false)}>{name}<ArrowUpRight size={18} /></NavLink>{name === 'Galerija' && categories.map(([path, label]) => <Link className="jewel-mobile-category" key={path} to={path} onClick={() => setOpen(false)}>{label}</Link>)}</React.Fragment>)}</nav>}
 </header>;
}
