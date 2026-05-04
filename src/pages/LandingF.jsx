import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Shield, ArrowUpRight,
  Phone, Mail, MapPin, Zap, Calendar,
  Brush, MessageSquare, TrendingUp, Menu, X,
  ChevronDown, CheckCircle
} from 'lucide-react'
import Reveal from '../components/Reveal'
import ParallaxImage from '../components/ParallaxImage'

/* ── Espresso & Modern ── warm dark brown + coral ── */

const bg      = '#1a0f08'
const bgLight = '#2a1c10'
const coral     = '#ff6b4a'
const coralDark = '#e85a3a'
const coralSoft = '#ff6b4a15'
const textLight = '#b8a090'
const textMuted = '#8a7060'

const WA = 'https://wa.me/351914677781'
const MAILTO = 'mailto:hello@lisbonguestmanagement.pt'
const TEL = 'tel:+351914677781'

const img = {
  hero:      'https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=1600&q=80',
  cityscape: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=1600&q=80',
  tram:      'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1600&q=80',
}

const css = `
.lf { background:${bg}; color:${textLight}; font-family:'Space Grotesk',sans-serif; overflow-x:hidden; scrollbar-width:none; }
.lf::-webkit-scrollbar { display:none; }
.lf section { padding:120px 20px; }
.lf .wrap { max-width:1100px; margin:0 auto; }
.lf h1,.lf h2,.lf h3 { color:#fff; font-weight:600; }

/* ── Nav ── */
.lf-nav { position:fixed;top:0;left:0;right:0;z-index:100;padding:16px 40px;
  display:flex;justify-content:space-between;align-items:center;
  background:${bg}ee;backdrop-filter:blur(20px);border-bottom:1px solid #ffffff08; }
.lf-brand { display:inline-flex;flex-direction:column;gap:2px;line-height:1; }
.lf-brand .b-lisbon { color:${coral};font-size:0.58rem;font-weight:600;letter-spacing:0.28em;text-transform:uppercase; }
.lf-brand .b-guestmgmt { color:#fff;font-size:0.92rem;font-weight:700;letter-spacing:0.02em; }
.lf-links { display:flex;gap:28px;align-items:center; }
.lf-links a { color:${textLight};font-size:0.85rem;font-weight:500;transition:color 0.3s; }
.lf-links a:hover { color:${coral}; }
.lf-nav-cta { background:transparent;color:${coral};padding:9px 22px;border-radius:8px;
  font-size:0.85rem;font-weight:600;border:1px solid ${coral}50;cursor:pointer;
  font-family:'Space Grotesk',sans-serif;transition:all 0.3s; }
.lf-nav-cta:hover { background:${coralSoft};border-color:${coral}; }
.lf-hamburger { display:none;background:none;border:none;cursor:pointer;
  color:#fff;padding:4px;line-height:0; }

/* ── Mobile menu ── */
.lf-mobile-menu { position:fixed;top:0;left:0;right:0;bottom:0;z-index:99;
  background:${bg};display:flex;flex-direction:column;align-items:center;
  justify-content:center;gap:32px; }
.lf-mobile-menu a { color:#fff;font-size:1.5rem;font-weight:600;
  letter-spacing:-0.02em;text-decoration:none;transition:color 0.2s; }
.lf-mobile-menu a:hover { color:${coral}; }
.lf-mobile-menu .lf-nav-cta { font-size:1rem;padding:14px 36px;border-radius:10px; }

/* ── Hero ── */
.lf-hero { min-height:100vh;display:flex;align-items:center;padding-top:100px;padding-bottom:80px;
  position:relative;overflow:hidden; }
.lf-hero-bg { position:absolute;inset:0;
  background:url('${img.hero}') center/cover no-repeat; opacity:0.25; }
.lf-hero-bg::after { content:'';position:absolute;inset:0;
  background:linear-gradient(180deg,${bg} 0%,transparent 50%,${bg} 100%); }
.lf-hero::before { content:'';position:absolute;top:10%;right:-5%;width:500px;height:500px;
  border:1.5px solid ${coral}25;border-radius:50%;pointer-events:none; }
.lf-hero::after { content:'';position:absolute;top:30%;right:5%;width:300px;height:300px;
  border:1.5px solid ${coral}18;border-radius:50%;pointer-events:none; }
.lf-hero-inner { position:relative;z-index:1; }
.lf-badge { display:inline-flex;align-items:center;gap:8px;background:${coralSoft};
  color:${coral};font-size:0.78rem;font-weight:600;padding:10px 18px;border-radius:8px;
  margin-bottom:32px;border:1px solid ${coral}25; }
.lf-hero h1 { font-size:clamp(2.8rem,7vw,5.5rem);line-height:1.04;letter-spacing:-0.04em;
  margin-bottom:28px; }
.lf-hero h1 span { position:relative;display:inline-block; }
.lf-hero h1 span::after { content:'';position:absolute;bottom:4px;left:0;right:0;
  height:6px;background:${coral};opacity:0.4;border-radius:3px; }
.lf-hero-nowrap { white-space:nowrap; }
.lf-dot { color:${coral}; }
.lf-hero p { font-size:1.15rem;line-height:1.8;max-width:520px;margin-bottom:48px; }
.lf-hero-btns { display:flex;gap:14px;flex-wrap:wrap; }
.lf-btn { background:${coral};color:#fff;padding:16px 32px;border-radius:10px;
  font-size:0.88rem;font-weight:600;border:none;cursor:pointer;
  font-family:'Space Grotesk',sans-serif;transition:all 0.3s;
  display:inline-flex;align-items:center;gap:8px;text-decoration:none; }
.lf-btn:hover { background:${coralDark};transform:translateY(-2px);box-shadow:0 12px 32px ${coral}33; }
.lf-btn-o { background:transparent;color:#fff;padding:16px 32px;border-radius:10px;
  font-size:0.88rem;font-weight:600;border:1px solid #ffffff20;cursor:pointer;
  font-family:'Space Grotesk',sans-serif;transition:all 0.3s;
  display:inline-flex;align-items:center;gap:8px;text-decoration:none; }
.lf-btn-o:hover { border-color:${coral};color:${coral};background:${coralSoft};transform:translateY(-2px); }

/* ── Section headers ── */
.lf-sh { text-align:center;margin-bottom:72px; }
.lf-sh h2 { font-size:clamp(1.8rem,4vw,3.2rem);letter-spacing:-0.03em;margin-bottom:14px; }
.lf-sh p { color:${textMuted};max-width:440px;margin:0 auto;font-size:0.95rem; }

/* ── Services ── */
.lf-services { background:${bgLight}; }
.lf-sg { display:grid;grid-template-columns:repeat(3,1fr);gap:24px; }
.lf-sc { background:${bg};border:1px solid #ffffff08;border-radius:16px;
  padding:40px 28px;transition:all 0.4s;position:relative;overflow:hidden; }
.lf-sc:hover { border-color:${coral}33;transform:translateY(-6px);box-shadow:0 16px 40px rgba(0,0,0,0.4); }
.lf-sc:hover::before { transform:scaleX(1); }
.lf-sc::before { content:'';position:absolute;top:0;left:0;right:0;height:3px;
  background:${coral};transform:scaleX(0);transform-origin:left;transition:transform 0.4s; }
.lf-sc .ico { width:52px;height:52px;background:${coral};color:#fff;border-radius:12px;
  display:flex;align-items:center;justify-content:center;margin-bottom:24px; }
.lf-sc h3 { font-size:1.05rem;margin-bottom:10px; }
.lf-sc p { font-size:0.88rem;line-height:1.7;color:${textMuted}; }
@media(max-width:768px){ .lf-sg{grid-template-columns:1fr;} }

/* ── Process ── */
.lf-proc { background:${bg}; }
.lf .lf-proc { padding:72px 20px; }
.lf-proc-steps { display:flex;gap:24px;justify-content:center;flex-wrap:wrap; }
.lf-pstep { flex:1;min-width:260px;max-width:340px;background:${bgLight};border-radius:16px;
  padding:40px 28px;border:1px solid #ffffff08;position:relative;overflow:hidden; }
.lf-pstep-num { position:absolute;top:16px;right:20px;font-size:4.5rem;font-weight:800;
  color:#ffffff15;line-height:1; }
.lf-pstep .ico { width:52px;height:52px;background:${coral};color:#fff;border-radius:12px;
  display:flex;align-items:center;justify-content:center;margin-bottom:24px; }
.lf-pstep h3 { font-size:1.05rem;margin-bottom:10px; }
.lf-pstep p { font-size:0.88rem;line-height:1.7;color:${textMuted}; }
.lf-proc-note { text-align:center;margin-top:40px;font-size:0.85rem;color:${textMuted};
  display:flex;align-items:center;justify-content:center;gap:8px; }
.lf-proc-note svg { color:${coral}; }

/* ── Parallax text ── */
.lf-parallax-wrap { display:flex;align-items:flex-end;justify-content:flex-start;
  height:100%;padding:48px 60px;box-sizing:border-box; }
.lf-parallax-text { font-family:'Space Grotesk',sans-serif;color:#fff;
  font-size:clamp(1.5rem,3vw,1.8rem);font-weight:500;letter-spacing:-0.01em;
  max-width:820px;line-height:1.5; }
.lf-parallax-sub { font-family:'Space Grotesk',sans-serif;color:#ffffffaa;font-size:0.85rem;
  margin-top:12px;text-transform:uppercase;letter-spacing:0.1em; }
/* ── FAQ ── */
.lf-faq { background:${bgLight}; }
.lf-faq-list { display:flex;flex-direction:column;gap:12px;max-width:760px;margin:0 auto; }
.lf-faq-item { background:${bg};border:1px solid #ffffff08;border-radius:16px;overflow:hidden;
  transition:border-color 0.3s; }
.lf-faq-item.open { border-color:${coral}50; }
.lf-faq-q { width:100%;background:none;border:none;padding:24px 28px;text-align:left;
  display:flex;justify-content:space-between;align-items:center;cursor:pointer;
  font-family:'Space Grotesk',sans-serif;font-size:0.95rem;font-weight:600;color:#fff;gap:16px; }
.lf-faq-q svg { flex-shrink:0;color:${coral};transition:transform 0.3s; }
.lf-faq-item.open .lf-faq-q svg { transform:rotate(180deg); }
.lf-faq-a { padding:0 28px 24px;font-size:0.9rem;line-height:1.75;color:${textMuted}; }

/* ── CTA ── */
.lf-cta { text-align:center;position:relative;overflow:hidden;background:${bg}; }
.lf .lf-cta { padding-top:120px; }
.lf-cta-ring { position:absolute;top:50%;left:50%;width:500px;height:500px;
  border:2px solid ${coral};border-radius:50%;pointer-events:none;
  animation:pulse-ring-f 4s ease-in-out infinite; }
@keyframes pulse-ring-f { 0%{transform:translate(-50%,-50%) scale(0.8);opacity:0.15;}
  50%{transform:translate(-50%,-50%) scale(1);opacity:0.05;}
  100%{transform:translate(-50%,-50%) scale(0.8);opacity:0.15;} }
.lf-cta .wrap { position:relative;z-index:1; }
.lf-cta h2 { font-size:clamp(2rem,5vw,3.5rem);letter-spacing:-0.03em;margin-bottom:20px; }
.lf-cta h2 span { color:${coral}; }
.lf-cta-sub { color:${textMuted};max-width:460px;margin:0 auto 40px;font-size:1.05rem;line-height:1.7; }
.lf-cta-btns { display:flex;gap:14px;justify-content:center;flex-wrap:wrap; }

/* ── Footer ── */
.lf-footer { padding:56px 40px 40px;border-top:1px solid ${coral}30; }
.lf-footer-top { display:flex;justify-content:space-between;align-items:flex-start;
  flex-wrap:wrap;gap:32px;margin-bottom:40px;max-width:1100px;margin-left:auto;margin-right:auto; }
.lf-footer-brand { display:inline-flex;flex-direction:column;gap:2px;line-height:1; }
.lf-footer-brand .b-lisbon { color:${coral};font-size:0.62rem;font-weight:600;letter-spacing:0.28em;text-transform:uppercase; }
.lf-footer-brand .b-guestmgmt { color:#fff;font-size:1rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase; }
.lf-footer-tagline { font-size:0.8rem;color:${textMuted};margin-top:6px; }
.lf-flinks { display:flex;gap:24px;flex-wrap:wrap; }
.lf-flinks a { color:${textMuted};transition:color 0.3s;font-size:0.85rem;
  display:inline-flex;align-items:center;gap:6px;text-decoration:none; }
.lf-flinks a:hover { color:${coral}; }
.lf-footer-bottom { border-top:1px solid #ffffff08;padding-top:24px;
  display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;
  font-size:0.78rem;color:${textMuted};max-width:1100px;margin:0 auto; }

@media(max-width:640px){
  .lf-links { display:none; }
  .lf-hamburger { display:block; }
  .lf section { padding:80px 20px; }
  .lf-nav { padding:12px 20px; }
  .lf-hero-btns .lf-btn,
  .lf-hero-btns .lf-btn-o { width:100%;justify-content:center; }
  .lf-proc-steps .lf-pstep { min-width:100%; }
  .lf-parallax-wrap { padding:32px 28px; }
  .lf-cta-btns .lf-btn,
  .lf-cta-btns .lf-btn-o { width:100%;justify-content:center; }
  .lf-footer { padding:40px 20px 32px; }
  .lf-footer-top { flex-direction:column; }
  .lf-flinks { flex-direction:column;gap:12px; }
  .lf-footer-bottom { flex-direction:column;align-items:center;text-align:center; }
}
`

const services = [
  { icon: <Calendar size={22} />, title: 'Your calendar fills itself', desc: 'Automated scheduling eliminates gaps and double bookings. More nights booked, less time managing.' },
  { icon: <MessageSquare size={22} />, title: 'Zero late-night messages', desc: 'Fast, friendly guest responses 24/7. We handle every message so you never miss a booking — or lose sleep.' },
  { icon: <Brush size={22} />, title: 'Hotel-grade cleaning, every time', desc: 'Dedicated cleaning crews on standby between every stay. Guests notice. Reviews reflect it.' },
  { icon: <Shield size={22} />, title: 'Your property stays protected', desc: 'Security deposits, damage prevention, and regular property inspections — all handled before you have to ask.' },
  { icon: <TrendingUp size={22} />, title: 'Higher rates, automatically', desc: 'AI-driven pricing reacts to Lisbon demand, local events, and competitor rates in real time.' },
  { icon: <Zap size={22} />, title: 'More 5-star reviews', desc: 'A great guest experience earns great reviews. Great reviews earn higher rankings. We design for the full loop.' },
]

const faqs = [
  {
    q: 'What does it cost?',
    a: 'We work on a simple commission model — no upfront fees, no monthly retainers. We only earn when you do. The exact percentage depends on your property; we\'ll be transparent about it on our first call.',
  },
  {
    q: 'Do I lose control of my Airbnb account?',
    a: 'Never. You keep full ownership and visibility of your listing at all times. We operate within your account, but it\'s always yours — you can check in on everything whenever you like.',
  },
  {
    q: 'How quickly can you get started?',
    a: 'Fast. Once we align on your goals, we have your property professionally photographed, listed, and actively earning within 5 business days.',
  },
  {
    q: 'What if a guest damages my property?',
    a: 'We manage security deposits on every booking and handle all communication with Airbnb\'s resolution centre directly. You won\'t need to chase anyone.',
  },
  {
    q: 'What if I want to use the property myself?',
    a: 'Just let us know. Block any dates you want — we make sure the property is cleaned and ready before you arrive.',
  },
  {
    q: 'Can I cancel at any time?',
    a: 'Yes. No lock-in contracts, ever. Give us 30 days\' notice and we handle a clean handover back to you.',
  },
]

const stagger = { visible: { transition: { staggerChildren: 0.1 } } }
const slideUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } } }
const scaleIn = { hidden: { opacity: 0, scale: 0.92 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } } }

export default function LandingF() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [faqOpen, setFaqOpen] = useState(null)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="lf">
      <style>{css}</style>

      <nav className="lf-nav">
        <span className="lf-brand"><span className="b-lisbon">LISBON</span><span className="b-guestmgmt">Guest Management</span></span>
        <div className="lf-links">
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#faq">FAQ</a>
          <a href={WA} target="_blank" rel="noopener noreferrer">
            <button type="button" className="lf-nav-cta">Book a Call</button>
          </a>
        </div>
        <button
          type="button"
          className="lf-hamburger"
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="lf-mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
          >
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#process" onClick={closeMenu}>Process</a>
            <a href="#faq" onClick={closeMenu}>FAQ</a>
            <a href={WA} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
              <button type="button" className="lf-nav-cta">Book a Call</button>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Hero ── */}
      <section className="lf-hero">
        <div className="lf-hero-bg" />
        <div className="wrap lf-hero-inner">
          <Reveal preset="fade-up" delay={0}>
            <div className="lf-badge"><Zap size={14} /> Lisbon-based property management</div>
          </Reveal>
          <Reveal preset="fade-up" delay={0.15} duration={0.7}>
            <h1>Stop answering guests<br />at midnight.<br />Start <span className="lf-hero-nowrap"><span>earning more</span><span className="lf-dot">.</span></span></h1>
          </Reveal>
          <Reveal preset="fade-up" delay={0.3}>
            <p>We take over your Airbnb — guests, cleaning, pricing, reviews — so you stop managing and start collecting. Local team, Lisbon market expertise.</p>
          </Reveal>
          <Reveal preset="fade-up" delay={0.45}>
            <div className="lf-hero-btns">
              <a href={WA} target="_blank" rel="noopener noreferrer" className="lf-btn">
                Get Started <ArrowUpRight size={16} />
              </a>
              <a href={MAILTO} className="lf-btn-o">
                Send us an email
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" className="lf-services">
        <div className="wrap">
          <Reveal preset="fade-up">
            <div className="lf-sh">
              <h2>Everything handled. Nothing skipped.</h2>
              <p>Full-stack management built for Lisbon's short-let market</p>
            </div>
          </Reveal>
          <motion.div className="lf-sg" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={stagger}>
            {services.map(s => (
              <motion.div key={s.title} className="lf-sc" variants={slideUp}>
                <div className="ico">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Cityscape parallax ── */}
      <ParallaxImage src={img.cityscape} alt="Lisbon cityscape" height="420px"
        overlay="linear-gradient(135deg, rgba(26,15,8,0.8), rgba(26,15,8,0.45))">
        <div className="lf-parallax-wrap">
          <div>
            <p className="lf-parallax-text">Lisbon short-let demand grew 38% in 2024.<br />Your property should be capitalising on it.</p>
            <p className="lf-parallax-sub">Scarpa — Lisbon Guest Management</p>
          </div>
        </div>
      </ParallaxImage>

      {/* ── Process ── */}
      <section id="process" className="lf-proc">
        <div className="wrap">
          <Reveal preset="fade-up">
            <div className="lf-sh">
              <h2>Three steps to freedom</h2>
              <p>From first call to first booking in under a week</p>
            </div>
          </Reveal>
          <motion.div className="lf-proc-steps" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger}>
            {[
              ['01', <Phone size={22} />, 'Book a 15-min call', 'A quick conversation about your property, your goals, and what success looks like for you. No sales pressure.'],
              ['02', <Zap size={22} />, 'We go live in 5 days', 'Professional photos, optimised listing, dynamic pricing strategy. Your property is live and earning within 5 business days.'],
              ['03', <TrendingUp size={22} />, 'You collect, we handle it', 'Every guest, every clean, every review — managed. You check your earnings dashboard and that\'s it.'],
            ].map(([n, ico, t, d]) => (
              <motion.div key={n} className="lf-pstep" variants={slideUp}>
                <div className="lf-pstep-num">{n}</div>
                <div className="ico">{ico}</div>
                <h3>{t}</h3>
                <p>{d}</p>
              </motion.div>
            ))}
          </motion.div>
          <Reveal preset="fade-up" delay={0.3}>
            <p className="lf-proc-note">
              <CheckCircle size={15} /> No lock-in contracts — cancel any time with 30 days' notice
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="lf-faq">
        <div className="wrap">
          <Reveal preset="fade-up">
            <div className="lf-sh">
              <h2>Common questions</h2>
              <p>Everything you'd want to know before handing over the keys</p>
            </div>
          </Reveal>
          <div className="lf-faq-list">
            {faqs.map((item, i) => (
              <Reveal key={i} preset="fade-up" delay={i * 0.05}>
                <div className={`lf-faq-item${faqOpen === i ? ' open' : ''}`}>
                  <button
                    type="button"
                    className="lf-faq-q"
                    onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                    aria-expanded={faqOpen === i}
                  >
                    {item.q}
                    <ChevronDown size={18} />
                  </button>
                  <AnimatePresence initial={false}>
                    {faqOpen === i && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p className="lf-faq-a">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="lf-cta">
        <div className="lf-cta-ring" />
        <div className="wrap">
          <Reveal preset="fade-up">
            <h2>Be relaxed &amp; <span>start earning</span>.</h2>
            <p className="lf-cta-sub">Book a free 15-minute call. No obligation, no sales pitch — just an honest look at what your property could earn under management.</p>
            <div className="lf-cta-btns">
              <a href={WA} target="_blank" rel="noopener noreferrer" className="lf-btn">
                Book Your Free Call <ArrowUpRight size={16} />
              </a>
              <a href={MAILTO} className="lf-btn-o">
                Email us instead
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="lf-footer">
        <div className="lf-footer-top">
          <div>
            <div className="lf-footer-brand"><span className="b-lisbon">LISBON</span><span className="b-guestmgmt">Guest Management</span></div>
            <p className="lf-footer-tagline">Lisbon property management, done properly.</p>
          </div>
          <div className="lf-flinks">
            <a href={TEL}><Phone size={14} /> +351 914 677 781</a>
            <a href={MAILTO}><Mail size={14} /> hello@lisbonguestmanagement.pt</a>
            <a href="#"><MapPin size={14} /> Lisbon, Portugal</a>
          </div>
        </div>
        <div className="lf-footer-bottom">
          <span>&copy; 2026 Lisbon Guest Management. All rights reserved.</span>
          <span>Commission-based · No upfront fees · Cancel any time</span>
        </div>
      </footer>
    </div>
  )
}
