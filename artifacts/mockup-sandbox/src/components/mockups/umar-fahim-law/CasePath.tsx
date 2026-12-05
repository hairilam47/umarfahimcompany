import { useState, type FormEvent } from "react";
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Menu, Phone, Scale, X } from "lucide-react";
import "./casepath.css";

const matters = [
  { title: "A dispute or claim", note: "Civil & commercial litigation", tag: "DISPUTES", detail: "When a disagreement needs a clear next move, our team can help you understand your options and the process ahead." },
  { title: "A property transaction", note: "Conveyancing & real estate", tag: "PROPERTY", detail: "Buying, selling or transferring property? Get practical guidance through the documents, timelines and decisions." },
  { title: "A business decision", note: "Corporate & commercial", tag: "BUSINESS", detail: "From contracts to company matters, speak with a lawyer about the legal details behind your next decision." },
  { title: "A personal matter", note: "Criminal, injury & family planning", tag: "PERSONAL", detail: "Discuss a sensitive matter in confidence and find a considered way forward, at your own pace." },
];

const services = ["Civil & Commercial Litigation", "Criminal Litigation", "Property & Real Estate Law", "Contract Drafting & Agreements", "Business & Corporate Law", "Wills, Hibah, Trusts & Estate Planning", "Personal Injury"];

export default function CasePath() {
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showServices, setShowServices] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", topic: "" });

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <main className="casepath">
      <div className="cp-ribbon"><span>UMAR FAHIM &amp; CO. <i>—</i> ADVOCATES &amp; SOLICITORS</span><a href="tel:+6068526837"><Phone size={13} /> +60 6-852 6837</a></div>
      <header className="cp-header">
        <a className="cp-brand" href="#start" aria-label="Umar Fahim and Co home"><span className="cp-mark"><Scale size={22} /></span><span>UMAR FAHIM <b>&amp; CO.</b><small>LEGAL COUNSEL · MELAKA</small></span></a>
        <nav className={menuOpen ? "cp-nav open" : "cp-nav"}><a href="#path" onClick={() => setMenuOpen(false)}>Find your path</a><a href="#approach" onClick={() => setMenuOpen(false)}>How we work</a><a href="#people" onClick={() => setMenuOpen(false)}>Our people</a><a className="cp-nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Make an enquiry <ArrowUpRight size={15} /></a></nav>
        <button className="cp-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="cp-hero" id="start">
        <div className="cp-hero-copy">
          <p className="cp-kicker"><span /> LEGAL COUNSEL, MADE CLEAR</p>
          <h1>Start with<br /><em>what’s happening.</em></h1>
          <p className="cp-lede">You don’t need to know the legal answer yet. Tell us what brings you here, and we’ll help make the next step clearer.</p>
          <a className="cp-text-link" href="#path">Find a starting point <ArrowDownRight size={17} /></a>
          <div className="cp-hero-foot"><span>01 — Ayer Keroh, Melaka</span><span>Clear counsel. Local perspective.</span></div>
        </div>
        <div className="cp-hero-art" aria-hidden="true">
          <div className="cp-art-orbit orbit-one" /><div className="cp-art-orbit orbit-two" />
          <div className="cp-art-sun" /><div className="cp-art-arch"><div className="cp-art-inner" /></div>
          <div className="cp-art-label">A steady hand<br />for what matters.</div>
          <span className="cp-art-coord">MELAKA<br />2° 15' N / 102° 15' E</span>
        </div>
      </section>

      <section className="cp-path-section" id="path">
        <div className="cp-path-intro">
          <p className="cp-kicker"><span /> A PLACE TO BEGIN</p>
          <h2>What brings<br />you <em>to us?</em></h2>
          <p>Choose the closest fit. It’s only a starting point — we’ll listen before we advise.</p>
          <div className="cp-path-count"><b>0{active + 1}</b><span> / 04</span><div><i style={{ transform: `scaleX(${(active + 1) / 4})` }} /></div></div>
        </div>
        <div className="cp-path-workspace">
          <div className="cp-choice-list" role="tablist" aria-label="Choose a legal matter">
            {matters.map((matter, i) => <button key={matter.title} className={`cp-choice ${active === i ? "selected" : ""}`} role="tab" aria-selected={active === i} onClick={() => setActive(i)}>
              <span className="cp-choice-num">0{i + 1}</span><span className="cp-choice-copy"><b>{matter.title}</b><small>{matter.note}</small></span><ArrowRight size={18} className="cp-choice-arrow" />
            </button>)}
          </div>
          <article className="cp-answer" role="tabpanel">
            <span className="cp-answer-tag">{matters[active].tag} <span>·</span> A CONVERSATION STARTS HERE</span>
            <h3>{matters[active].title}</h3>
            <p>{matters[active].detail}</p>
            <a href="#contact" className="cp-answer-cta">Talk this through <ArrowUpRight size={16} /></a>
            <span className="cp-answer-index">UFC / 0{active + 1}</span>
          </article>
          <div className="cp-path-note"><span className="cp-note-mark">i</span><p>Not sure where your matter fits? That’s perfectly fine. <a href="#contact">Tell us in your own words.</a></p></div>
        </div>
      </section>

      <section className="cp-services" id="approach">
        <div className="cp-services-head"><div><p className="cp-kicker"><span /> OUR PRACTICE</p><h2>One firm.<br /><em>Many ways forward.</em></h2></div><p>Professional legal guidance for individuals and businesses, from our office in Ayer Keroh.</p></div>
        <div className={`cp-service-panel ${showServices ? "expanded" : ""}`}>
          <button className="cp-service-trigger" onClick={() => setShowServices(!showServices)} aria-expanded={showServices}><span><b>Practice areas</b><small>Explore the work we do</small></span><span className="cp-service-trigger-right">{showServices ? "CLOSE" : "VIEW ALL"} <ChevronDown size={16} /></span></button>
          {showServices && <div className="cp-service-list">{services.map((service, index) => <a key={service} href="#contact"><span>0{index + 1}</span>{service}<ArrowUpRight size={15} /></a>)}</div>}
        </div>
        <div className="cp-services-foot"><span>Serving Melaka and beyond</span><span>01 / 07</span></div>
      </section>

      <section className="cp-people" id="people">
        <div className="cp-people-mark" aria-hidden="true"><span>UF</span><i /><i /><i /></div>
        <div className="cp-people-copy"><p className="cp-kicker"><span /> PEOPLE YOU CAN SPEAK WITH</p><h2>Grounded here.<br /><em>Ready to listen.</em></h2><p>Umar Fahim &amp; Co. is a Melaka legal practice led by three partners, working closely with people and businesses through consequential moments.</p><div className="cp-partners"><div><b>Umar Zulkarnain</b><span>Founding Partner</span></div><div><b>Muhammad Fahim</b><span>Managing Partner</span></div><div><b>Muhammad Amir Affendi</b><span>Partner</span></div></div></div>
      </section>

      <section className="cp-contact" id="contact">
        <div className="cp-contact-lead"><p className="cp-kicker"><span /> YOUR NEXT STEP</p><h2>Let’s begin<br /><em>with a conversation.</em></h2><p>Share a little about what’s happening. Our office will be in touch to help you take it from there.</p><div className="cp-direct"><span>Prefer to call?</span><a href="tel:+6068526837">+60 6-852 6837 <ArrowUpRight size={15} /></a><small>No. 83-1, Jalan TU 41, Taman Tasik Utama<br />75450 Ayer Keroh, Melaka, Malaysia</small></div></div>
        <form className="cp-form" onSubmit={submit}>
          {sent ? <div className="cp-success"><span><Check size={19} /></span><p className="cp-kicker">ENQUIRY NOTED</p><h3>Thank you, {form.name || "we’ll be in touch"}.</h3><p>Your request is ready for our office. For urgent matters, please call us directly.</p><button type="button" onClick={() => { setSent(false); setForm({ name: "", phone: "", topic: "" }); }}>Send another enquiry <ArrowRight size={15} /></button></div> : <>
            <div className="cp-form-top"><span>01</span><b>Tell us how to reach you</b><small>We’ll handle your enquiry with care.</small></div>
            <label>Your name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Name" /></label>
            <label>Phone number<input required type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+60" /></label>
            <label>What is this about?<select value={form.topic} onChange={e => setForm({ ...form, topic: e.target.value })}><option value="">Select a starting point</option>{matters.map(m => <option key={m.title}>{m.title}</option>)}<option>Something else</option></select></label>
            <button className="cp-submit" type="submit">Request a conversation <ArrowRight size={17} /></button>
            <p className="cp-privacy">Submitting this form does not create a lawyer-client relationship. Please do not include confidential details.</p>
          </>}
        </form>
      </section>

      <footer className="cp-footer"><a className="cp-brand footer-brand" href="#start"><span className="cp-mark"><Scale size={20} /></span><span>UMAR FAHIM <b>&amp; CO.</b><small>ADVOCATES &amp; SOLICITORS</small></span></a><p>Ayer Keroh, Melaka · Malaysia</p><a className="cp-backtop" href="#start">Back to beginning <ArrowLeft size={14} /></a><small>© {new Date().getFullYear()} Umar Fahim &amp; Co. · General information only; not legal advice.</small></footer>
    </main>
  );
}
