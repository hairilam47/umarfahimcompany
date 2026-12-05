import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Facebook, Instagram, Menu, MessageCircle, Phone, Scale, X } from 'lucide-react';
import exteriorSign from '../../../attached_assets/0_34yvMRAyjMcbsgz8g37biIEUU1aMnvrt1n2UC8CEio4QzhfvKhlJYXc24WoX_1796480276789.jpg';
import emblem from '../../../attached_assets/0_2djemrd9GSI8UwqyghPJY7CjljXI57WrTqMcULxOksn7nrEdCOt3NJveV3ZS_1796480278988.jpg';
import courthousePartners from '../../../attached_assets/0aOPXPAEfRLkpwqr8o1dAAQiF8pFej2MJ7b87kCLKnarwwDgslQx5s5NUWIywv_1796487628212.png';
import umarPortrait from '../../../attached_assets/0_15gcA843JsNYOPdv8oLGBRfsEEbJozs8osY5CsU8bxCIGckd3S7tLMMHkitE_1796480319226.png';
import fahimPortrait from '../../../attached_assets/1_15y0gnykG5aUrKIEsOhASfzqnOHX6EKC0fWdpAkgLVatsi2O0SquurZe1of9_1796480319235.jpg';
import amirPortrait from '../../../attached_assets/2_28XTA6wZeoMQRR4rX39TCnzxJovmGrCTX6MlsMsnd1H7UesPxEKfysKDZy5t_1796480319235.png';

const address = 'No. 83-1, Jalan TU 41, Taman Tasik Utama, 75450 Ayer Keroh, Melaka, Malaysia';
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=No.+83-1%2C+Jalan+TU+41%2C+Taman+Tasik+Utama%2C+75450+Ayer+Keroh%2C+Melaka%2C+Malaysia';
const whatsappUrl = 'https://api.whatsapp.com/send?phone=60105135543&text=Hi%20Tetuan%20Umar%20Fahim%20%26%20CO%20here%20we%20will%20reply%20as%20soon%20as%20possible%20';
const facebookUrl = 'https://facebook.com/ufclegal';
const instagramUrl = 'https://instagram.com/umarfahimco';
const areas = [
  'Civil & Commercial Litigation',
  'Criminal Litigation',
  'Property & Real Estate Law (Conveyancing)',
  'Contract Drafting & Agreements',
  'Business & Corporate Law',
  'Wills (Hibah), Trusts, & Estate Planning',
  'Personal Injury',
];

const partners = [
  {
    id: 'umar-zulkarnain',
    name: 'Umar Zulkarnain',
    role: 'Founding Partner',
    image: umarPortrait,
    alt: 'Portrait of Umar Zulkarnain, Founding Partner',
    introductions: [
      'He started the firm in June 2022. Umar Hakeem bin Zulkarnain has quickly established himself as a dedicated and effective advocate for clients, specialising in criminal and civil litigation. His commitment to providing personalised, high-quality legal services has made a significant impact on both his clients and the firm.',
      'Umar earned his LL.B. degree from the International Islamic University of Malaysia. In a short time, he has successfully handled a diverse range of legal matters, including criminal litigation and high-value civil suits, demonstrating a keen understanding of the law and a commitment to achieving favorable outcomes.',
      'Umar is deeply committed to making a positive impact in the local community. He believes that legal professionals have a responsibility to contribute to society beyond the courtroom. Umar dedicates a significant portion of his time to providing pro bono legal services to individuals and families in need. By offering free legal assistance, he helps ensure that everyone has access to justice, regardless of their financial situation.',
    ],
  },
  {
    id: 'muhammad-fahim',
    name: 'Muhammad Fahim',
    role: 'Managing Partner',
    image: fahimPortrait,
    alt: 'Portrait of Muhammad Fahim, Managing Partner',
    introductions: [
      'Managing Partner Muhammad Fahim steers Umar Fahim & Co with expertise in civil litigation, personal injury, and corporate matters. His client-first philosophy and track record of success have made the firm a go-to legal resource.',
      'Muhammad Fahim holds a Bachelor’s degree from the International Islamic University of Malaysia. A seasoned litigator, he specializes in complex civil disputes, personal injury claims, and corporate legal advisory. Known for his strategic acumen in negotiation and litigation, Fahim has secured consistent favorable outcomes for clients, earning a reputation as a trusted advocate.',
      'In addition to his legal practice, Muhammad Fahim oversees the intake of civil litigation cases for the firm, ensuring that each potential client receives thorough and compassionate evaluation. He is dedicated to understanding clients’ unique situations and guiding them through the legal process with clarity and support.',
    ],
  },
  {
    id: 'muhammad-amir-affendi',
    name: 'Muhammad Amir Affendi',
    role: 'Partner',
    image: amirPortrait,
    alt: 'Portrait of Muhammad Amir Affendi, Partner',
    introductions: [
      'As a Partner at Umar Fahim & Co, Amir Affendi is a distinguished legal professional with a double degree in Law (L.L.B Hons) and Shariah Law (L.L.B S Hons) from the prestigious International Islamic University Malaysia. With three years of practical experience, Amir has cultivated a versatile legal practice, specialising in conveyancing, corporate matters, inheritance, and general litigation.',
      'In his conveyancing practice, Amir expertly handles sale and purchase agreements, business and housing loans, and deeds of gift, offering comprehensive support to ensure seamless and efficient transactions. His in-depth understanding of the legal and procedural aspects allows him to deliver exceptional value to clients, ensuring that every deal is carried out with precision and care.',
      'Amir Affendi is equally adept in corporate legal matters, providing strategic advice on business transactions and corporate governance. His expertise extends to inheritance law, where he assists clients in managing estate planning and probate matters with sensitivity and professionalism.',
    ],
  },
];

function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <a href="#home" className={`brand-lockup ${inverse ? 'brand-inverse' : ''}`} aria-label="Umar Fahim & Co. home">
      <span className="brand-mark"><img src={emblem} alt="" width="52" height="42" /></span>
      <span className="brand-name">UMAR FAHIM <span>&amp; CO.</span><small>ADVOCATES &amp; SOLICITORS</small></span>
    </a>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const navLinks = [
    ['The firm', '#firm'],
    ['Practice areas', '#practice'],
    ['Our partners', '#partners'],
    ['Contact', '#contact'],
  ];

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="topline">
        <div className="container topline-inner">
          <nav className="topline-actions" aria-label="Quick contact and social links">
            <a href="tel:+6068526837" aria-label="Call Umar Fahim and Company at +60 6-852 6837"><Phone size={13} aria-hidden="true" /> +60 6-852 6837</a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Message Umar Fahim & Co. on WhatsApp">
              <MessageCircle size={13} aria-hidden="true" /> WhatsApp
            </a>
            <a className="topline-social-link" href={facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Umar Fahim & Co. on Facebook">
              <Facebook size={14} aria-hidden="true" />
            </a>
            <a className="topline-social-link" href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Umar Fahim & Co. on Instagram">
              <Instagram size={14} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav id="primary-navigation" className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            {navLinks.map(([label, href]) => <a className="nav-link" href={href} key={href} onClick={closeMenu}>{label}</a>)}
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Speak with us <ArrowUpRight size={15} /></a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-image" role="img" aria-label="Exterior sign of Umar Fahim & Co. at its Melaka practice" style={{ backgroundImage: `url("${exteriorSign}")` }} />
          <div className="hero-shade" />
          <div className="container hero-content">
            <h1 id="hero-title" className="serif fade-up delay-1">A steady hand<br />for <em>what matters.</em></h1>
            <p className="hero-copy fade-up delay-2">Based in Melaka, Umar Fahim &amp; Co. provides clear legal guidance to individuals and businesses across Malaysia.</p>
            <a className="button button-gold fade-up delay-2" href="#practice">Explore our practice <ArrowRight size={16} /></a>
          </div>
        </section>

        <section className="intro-section section-pad" id="firm" aria-labelledby="firm-title">
          <div className="container intro-grid">
            <div className="section-label"><span className="label-rule" /> The firm</div>
            <div className="intro-body">
              <h2 className="serif" id="firm-title">Based in Melaka.<br /><em>Serving clients across Malaysia.</em></h2>
              <div className="intro-lower">
                <p>Legal questions can feel complicated. From our office in Ayer Keroh, we help make the path ahead clearer with guidance throughout Malaysia on personal, property, commercial and dispute matters.</p>
                <a className="text-link" href="#contact">Find our office <ArrowRight size={16} /></a>
              </div>
            </div>
            <div className="intro-aside">
              <Scale size={30} strokeWidth={1.1} />
              <p>Umar Fahim &amp; Co.</p>
              <span>Advocates &amp; Solicitors<br />Melaka, Malaysia</span>
            </div>
          </div>
        </section>

        <section className="solutions-section section-pad" id="solutions" aria-labelledby="solutions-title">
          <div className="container solutions-grid">
            <div className="solutions-media">
              <img
                className="solutions-photo"
                src={courthousePartners}
                alt="Two people in legal attire outside Kompleks Mahkamah Melaka"
                width="818"
                height="1080"
                loading="lazy"
              />
            </div>
            <div className="solutions-copy">
              <div className="section-label"><span className="label-rule" /> What we deliver</div>
              <h2 className="serif" id="solutions-title">Expert Individual &amp; Corporate <em>Legal Solutions</em></h2>
              <p>At Umar Fahim &amp; Co., we pride ourselves on being a trusted and reliable legal partner for individuals, businesses, and financial institutions in our community. With deep roots in the local area, we understand the unique challenges and needs of our clients, and we are committed to delivering personalized, results-driven legal solutions. Whether you’re a local startup or a multinational corporation, Umar Fahim &amp; Co. is here to support your legal needs with professionalism and expertise.</p>
            </div>
          </div>
        </section>

        <section className="practice-section section-pad" id="practice" aria-labelledby="practice-title">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="section-label"><span className="label-rule" /> Areas of practice</div>
                <h2 className="serif" id="practice-title">Legal guidance,<br /><em>where you need it.</em></h2>
              </div>
              <p className="section-intro">We advise individuals and businesses throughout Malaysia across a range of legal matters.</p>
            </div>
            <div className="practice-list">
              {areas.map((area, index) => (
                <a className="practice-row" href="#contact" key={area}>
                  <span className="practice-number">0{index + 1}</span>
                  <h3>{area}</h3>
                  <span className="practice-arrow" aria-label={`Ask us about ${area}`}><ArrowUpRight size={19} /></span>
                </a>
              ))}
            </div>
            <div className="practice-footer"><span>Seven areas. One point of contact.</span><a href="#contact" className="text-link">Talk through your matter <ArrowRight size={16} /></a></div>
          </div>
        </section>

        <section className="partners-section section-pad" id="partners" aria-labelledby="partners-title">
          <div className="container">
            <div className="partners-heading">
              <div>
                <div className="section-label"><span className="label-rule" /> The people</div>
                <h2 className="serif" id="partners-title">Meet Your <em>Legal Expert</em></h2>
              </div>
            </div>
            <div className="partner-profiles">
              {partners.map((partner) => (
                <section
                  className="partner-profile"
                  id={`partner-${partner.id}`}
                  aria-labelledby={`${partner.id}-name`}
                  key={partner.id}
                >
                  <div className="partner-profile-media">
                    <img className="partner-profile-photo" src={partner.image} alt={partner.alt} width="500" height="650" loading="lazy" />
                  </div>
                  <div className="partner-profile-copy">
                    <p className="partner-profile-role">{partner.role}</p>
                    <h3 className="serif" id={`${partner.id}-name`}>{partner.name}</h3>
                    {partner.introductions.map((paragraph, index) => (
                      <p className="partner-profile-bio" key={`${partner.id}-bio-${index}`}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section className="office-section" aria-label="Our office in Melaka">
          <div className="office-image" style={{ backgroundImage: `url("${exteriorSign}")` }} role="img" aria-label="The Umar Fahim & Co. exterior sign" />
          <div className="office-copy">
            <span className="office-kicker">A local practice</span>
            <p className="serif">Here in<br /><em>Ayer Keroh.</em></p>
            <a href={mapUrl} target="_blank" rel="noreferrer">See our location <ArrowUpRight size={15} /></a>
          </div>
          <div className="office-caption">Taman Tasik Utama · Melaka</div>
        </section>

        <section className="contact-section section-pad" id="contact" aria-labelledby="contact-title">
          <div className="container contact-grid">
            <div className="contact-lead">
              <div className="section-label"><span className="label-rule" /> Get in touch</div>
              <h2 className="serif" id="contact-title">Start with<br /><em>a conversation.</em></h2>
              <p>Contact our office in Melaka to discuss where to begin.</p>
              <div className="contact-actions">
                <a className="button button-dark" href="tel:+6068526837"><Phone size={16} /> Call our office <ArrowUpRight size={15} /></a>
                <a className="button button-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={17} aria-hidden="true" /> Message us on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="contact-details">
              <div className="contact-detail">
                <span className="detail-index">01 / PHONE</span>
                <a href="tel:+6068526837" className="detail-main">+60 6-852 6837 <ArrowUpRight size={16} /></a>
              </div>
              <div className="contact-detail">
                <span className="detail-index">02 / OFFICE</span>
                <a href={mapUrl} target="_blank" rel="noreferrer" className="address-link"><span>{address}</span><ArrowUpRight size={16} /></a>
              </div>
              <div className="map-card">
                <span className="map-lines" aria-hidden="true" />
                <span className="map-pin"><span /></span>
                <span className="map-label">Umar Fahim &amp; Co.</span>
                <a href={mapUrl} target="_blank" rel="noreferrer" aria-label="Open directions to Umar Fahim & Co. in Google Maps">Open in Google Maps <ArrowUpRight size={14} /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div><Brand inverse /><p className="footer-location">Ayer Keroh, Melaka<br />Malaysia</p></div>
          <div className="footer-nav">
            <span>Explore</span>
            <a href="#firm">The firm</a><a href="#practice">Practice areas</a><a href="#partners">Our partners</a>
          </div>
          <div className="footer-nav">
            <span>Contact</span>
            <a href="tel:+6068526837">+60 6-852 6837</a>
            <a href={mapUrl} target="_blank" rel="noreferrer">Visit our office <ArrowUpRight size={13} /></a>
            <span className="footer-social-heading">Follow us</span>
            <div className="footer-social-buttons" role="group" aria-label="Social media links">
              <a className="footer-social-button" href={facebookUrl} target="_blank" rel="noopener noreferrer">
                <Facebook size={14} aria-hidden="true" /> Facebook
              </a>
              <a className="footer-social-button" href={instagramUrl} target="_blank" rel="noopener noreferrer">
                <Instagram size={14} aria-hidden="true" /> Instagram
              </a>
            </div>
          </div>
          <a className="back-top" href="#home">Back to top <ArrowUpRight size={16} /></a>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Umar Fahim &amp; Co.</span>
          <p>This website provides general information only and does not constitute legal advice.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
