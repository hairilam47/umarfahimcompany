import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Menu, Phone, Scale, X } from "lucide-react";
import exteriorSign from "../../../../../../attached_assets/0_34yvMRAyjMcbsgz8g37biIEUU1aMnvrt1n2UC8CEio4QzhfvKhlJYXc24WoX_1796480276789.jpg";
import umarPortrait from "../../../../../../attached_assets/0_15gcA843JsNYOPdv8oLGBRfsEEbJozs8osY5CsU8bxCIGckd3S7tLMMHkitE_1796480319226.png";
import fahimPortrait from "../../../../../../attached_assets/1_15y0gnykG5aUrKIEsOhASfzqnOHX6EKC0fWdpAkgLVatsi2O0SquurZe1of9_1796480319235.jpg";
import amirPortrait from "../../../../../../attached_assets/2_28XTA6wZeoMQRR4rX39TCnzxJovmGrCTX6MlsMsnd1H7UesPxEKfysKDZy5t_1796480319235.png";
import "./humanpractice.css";

const address = "No. 83-1, Jalan TU 41, Taman Tasik Utama, 75450 Ayer Keroh, Melaka, Malaysia";
const mapUrl = "https://www.google.com/maps/search/?api=1&query=No.+83-1%2C+Jalan+TU+41%2C+Taman+Tasik+Utama%2C+75450+Ayer+Keroh%2C+Melaka%2C+Malaysia";
const services = [
  "Civil & Commercial Litigation",
  "Criminal Litigation",
  "Property & Real Estate Law (Conveyancing)",
  "Contract Drafting & Agreements",
  "Business & Corporate Law",
  "Wills (Hibah), Trusts, & Estate Planning",
  "Personal Injury",
];
const partners = [
  { name: "Umar Zulkarnain", role: "Founding Partner", image: umarPortrait, bio: "As founding partner, Umar Zulkarnain helps lead the firm’s legal practice from Ayer Keroh, Melaka." },
  { name: "Muhammad Fahim", role: "Managing Partner", image: fahimPortrait, bio: "As managing partner, Muhammad Fahim helps lead the firm’s legal practice serving clients in Melaka." },
  { name: "Muhammad Amir Affendi", role: "Partner", image: amirPortrait, bio: "As a partner, Muhammad Amir Affendi is part of the team providing legal services from the firm’s Ayer Keroh office." },
];

function Mark() {
  return <span className="hp-mark"><Scale size={21} strokeWidth={1.5} /></span>;
}

export default function HumanPractice() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [["The firm", "#firm"], ["Practice areas", "#practice"], ["Our partners", "#partners"], ["Contact", "#contact"]];
  const closeMenu = () => setMenuOpen(false);
  return (
    <main className="human-practice" id="home">
      <div className="hp-top"><div className="hp-wrap hp-top-inner"><span>A legal practice in Melaka <i>·</i> Clear counsel, human first</span><a href="tel:+6068526837"><Phone size={13} /> +60 6-852 6837</a></div></div>
      <header className="hp-header"><div className="hp-wrap hp-header-inner">
        <a className="hp-brand" href="#home"><Mark /><span>UMAR FAHIM <b>&amp; CO.</b><small>ADVOCATES &amp; SOLICITORS · MELAKA</small></span></a>
        <button className="hp-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "hp-nav is-open" : "hp-nav"} aria-label="Main navigation">{nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}<a className="hp-nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15} /></a></nav>
      </div></header>

      <section className="hp-hero">
        <div className="hp-hero-image" style={{ backgroundImage: `url("${exteriorSign}")` }} />
        <div className="hp-hero-wash" />
        <div className="hp-wrap hp-hero-inner">
          <p className="hp-kicker"><span /> Good advice begins with listening</p>
          <h1>When life gets<br /><em>complicated,</em><br />start here.</h1>
          <p className="hp-hero-copy">Practical legal guidance for people and businesses in Melaka. No legal language required—just tell us what’s happening.</p>
          <a className="hp-button hp-button-coral" href="#practice">Find your next step <ArrowRight size={16} /></a>
          <a className="hp-scroll" href="#firm"><ArrowDown size={15} /> GET TO KNOW US</a>
        </div>
        <div className="hp-hero-note"><span>01</span> / Ayer Keroh, Melaka</div>
        <div className="hp-hero-stamp">HERE<br /><b>TO HELP</b><i>since day one</i></div>
      </section>

      <section className="hp-intro hp-section" id="firm"><div className="hp-wrap hp-intro-grid">
        <div className="hp-section-tag"><b>01</b><span /> THE FIRM</div>
        <div className="hp-intro-copy"><h2>Rooted in Melaka.<br /><em>Here for your next step.</em></h2><div className="hp-intro-lower"><p>Legal questions can feel complicated. We help make the path ahead clearer—with thoughtful guidance for personal, property, commercial and dispute matters, from our office in Ayer Keroh.</p><a className="hp-link" href="#contact">Come say hello <ArrowRight size={16} /></a></div></div>
        <aside className="hp-aside"><Mark /><p>Good people.<br />Straight answers.</p><small>Advocates &amp; Solicitors<br />Melaka, Malaysia</small></aside>
      </div></section>

      <section className="hp-practice hp-section" id="practice"><div className="hp-wrap">
        <div className="hp-practice-head"><div><div className="hp-section-tag"><b>02</b><span /> HOW WE CAN HELP</div><h2>Legal help for<br /><em>real life.</em></h2></div><p>Different situations call for different expertise. Let’s find the right place to begin.</p></div>
        <div className="hp-service-list">{services.map((service, i) => <a href="#contact" className="hp-service" key={service}><span className="hp-service-num">0{i + 1}</span><h3>{service}</h3><span className="hp-service-arrow"><ArrowUpRight size={18} /></span></a>)}</div>
        <div className="hp-practice-foot"><span>Seven areas of practice <i>·</i> One team beside you</span><a className="hp-link" href="#contact">Ask us about your matter <ArrowRight size={16} /></a></div>
      </div></section>

      <section className="hp-partners hp-section" id="partners"><div className="hp-wrap">
        <div className="hp-partners-heading"><div><div className="hp-section-tag"><b>03</b><span /> THE PEOPLE</div><h2>Good to meet<br /><em>you.</em></h2></div><p>Three partners. One local practice. Real conversations, from the first call onward.</p></div>
        <div className="hp-partner-grid">{partners.map((person, i) => <article className={`hp-partner hp-partner-${i + 1}`} key={person.name}><div className="hp-partner-photo"><img src={person.image} alt={`Portrait of ${person.name}`} loading="lazy" /><span>0{i + 1}</span></div><div className="hp-partner-info"><div><h3>{person.name}</h3><p className="hp-role">{person.role}</p><p className="hp-bio">{person.bio}</p></div><small>AYER KEROH · MELAKA</small></div></article>)}</div>
      </div></section>

      <section className="hp-office"><div className="hp-office-photo" style={{ backgroundImage: `url("${exteriorSign}")` }} /><div className="hp-office-tone" /><div className="hp-wrap hp-office-copy"><span>YOUR LOCAL LEGAL PRACTICE</span><p>Right here<br /><em>in Ayer Keroh.</em></p><a href={mapUrl} target="_blank" rel="noreferrer">Find our office <ArrowUpRight size={15} /></a></div><div className="hp-office-caption">TAMAN TASIK UTAMA <i>·</i> MELAKA</div></section>

      <section className="hp-contact hp-section" id="contact"><div className="hp-wrap hp-contact-grid">
        <div className="hp-contact-lead"><div className="hp-section-tag"><b>04</b><span /> GET IN TOUCH</div><h2>Let’s talk<br /><em>it through.</em></h2><p>Tell us a little about what’s happening. We’ll help you work out where to start.</p><a className="hp-button hp-button-ink" href="tel:+6068526837"><Phone size={15} /> Call our office <ArrowUpRight size={15} /></a></div>
        <div className="hp-contact-details"><div className="hp-detail"><small>01 / GIVE US A CALL</small><a href="tel:+6068526837">+60 6-852 6837 <ArrowUpRight size={16} /></a></div><div className="hp-detail"><small>02 / DROP BY</small><a href={mapUrl} target="_blank" rel="noreferrer">{address}<ArrowUpRight size={16} /></a></div><a className="hp-map" href={mapUrl} target="_blank" rel="noreferrer"><span className="hp-map-road road-a" /><span className="hp-map-road road-b" /><span className="hp-map-pin"><i /></span><b>Umar Fahim &amp; Co.</b><small>OPEN DIRECTIONS <ArrowUpRight size={13} /></small></a></div>
      </div></section>

      <footer className="hp-footer"><div className="hp-wrap hp-footer-main"><div><a className="hp-brand hp-footer-brand" href="#home"><Mark /><span>UMAR FAHIM <b>&amp; CO.</b><small>ADVOCATES &amp; SOLICITORS</small></span></a><p>Ayer Keroh, Melaka<br />Malaysia</p></div><div className="hp-footer-nav"><b>EXPLORE</b><a href="#firm">The firm</a><a href="#practice">Practice areas</a><a href="#partners">Our partners</a></div><div className="hp-footer-nav"><b>COME TALK</b><a href="tel:+6068526837">+60 6-852 6837</a><a href={mapUrl} target="_blank" rel="noreferrer">Visit our office <ArrowUpRight size={13} /></a></div><a className="hp-backtop" href="#home">Back to top <ArrowUpRight size={15} /></a></div><div className="hp-wrap hp-footer-bottom"><span>© {new Date().getFullYear()} Umar Fahim &amp; Co.</span><p>This website provides general information only and does not constitute legal advice.</p><span className="hp-footer-thanks"><Check size={13} /> Glad you’re here</span></div></footer>
    </main>
  );
}
