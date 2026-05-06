import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Search,
  Star,
  X
} from 'lucide-react';
import { slides } from './slidesData';
import './index.css';
import './App.css';

const slideVariants = {
  enter: (direction) => ({
    opacity: 0,
    rotateY: direction > 0 ? 42 : -42,
    x: direction > 0 ? 46 : -46,
    scale: 0.965,
    transformOrigin: direction > 0 ? '0% 50%' : '100% 50%',
    filter: 'brightness(0.82) saturate(0.92)'
  }),
  center: {
    opacity: 1,
    rotateY: 0,
    x: 0,
    scale: 1,
    filter: 'brightness(1) saturate(1)'
  },
  exit: (direction) => ({
    opacity: 0,
    rotateY: direction < 0 ? 42 : -42,
    x: direction < 0 ? 46 : -46,
    scale: 0.965,
    transformOrigin: direction < 0 ? '0% 50%' : '100% 50%',
    filter: 'brightness(0.82) saturate(0.92)'
  })
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * index, duration: 0.45, ease: 'easeOut' }
  })
};

function VoltLogo() {
  return (
    <div className="volt-logo" aria-label="VØLT">
      <div className="volt-mark">Vø</div>
      <div>
        <div className="volt-word">VØLT</div>
        <div className="volt-sub">by Gymrupt</div>
      </div>
    </div>
  );
}

function DeckHeader({ slide, index, total }) {
  return (
    <header className="deck-header">
      <VoltLogo />
      <div className="deck-meta">
        <span>{slide.eyebrow}</span>
        <strong>{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</strong>
      </div>
    </header>
  );
}

function CoverSlide({ slide }) {
  return (
    <section className="slide slide-cover">
      <img className="cover-image" src={slide.image} alt="" />
      <div className="cover-shade" />
      <Motion.div className="cover-content" initial="hidden" animate="visible">
        <Motion.div custom={0} variants={itemVariants} className="cover-eyebrow">{slide.eyebrow}</Motion.div>
        <Motion.h1 custom={1} variants={itemVariants}>{slide.title}</Motion.h1>
        <Motion.p custom={2} variants={itemVariants} className="cover-tagline">{slide.subtitle}</Motion.p>
        <Motion.div custom={3} variants={itemVariants} className="cover-note">Founding Partner Deck</Motion.div>
      </Motion.div>
    </section>
  );
}

function StatementSlide({ slide }) {
  return (
    <section className="slide statement-slide">
      <div className="problem-radar" aria-hidden="true">
        <div className="radar-ring ring-one" />
        <div className="radar-ring ring-two" />
        <div className="radar-ring ring-three" />
        <span>Price</span>
        <span>Proximity</span>
        <span>Average</span>
      </div>
      <div className="statement-copy">
        <div className="eyebrow">{slide.eyebrow}</div>
        <h1>{slide.title}</h1>
        <p>{slide.subtitle}</p>
        <blockquote>{slide.quote}</blockquote>
      </div>
      <div className="problem-grid">
        {slide.points.map((point, index) => (
          <Motion.div key={point.title} custom={index} variants={itemVariants} initial="hidden" animate="visible" className="problem-card">
            <point.icon size={28} />
            <h3>{point.title}</h3>
            <p>{point.text}</p>
          </Motion.div>
        ))}
      </div>
    </section>
  );
}

function ContrastSlide({ slide }) {
  return (
    <section className="slide contrast-slide">
      <div className="truth-art" aria-hidden="true">
        <span>Discounts</span>
        <span>Tools</span>
        <span>Campaigns</span>
        <strong>System</strong>
      </div>
      <div className="slide-title-block">
        <div className="eyebrow">{slide.eyebrow}</div>
        <h1>{slide.title}</h1>
      </div>
      <div className="contrast-grid">
        <div className="contrast-panel quiet">
          <span>Current market</span>
          <h2>{slide.leftTitle}</h2>
          {slide.left.map((item) => <p key={item}>{item}</p>)}
        </div>
        <div className="contrast-panel strong">
          <span>VØLT fixes</span>
          <h2>{slide.rightTitle}</h2>
          {slide.right.map((item) => <p key={item}>{item}</p>)}
        </div>
      </div>
      <div className="large-note">{slide.footer}</div>
    </section>
  );
}

function SplitHeroSlide({ slide }) {
  return (
    <section className="slide split-hero-slide">
      <div className="split-copy">
        <div className="network-stamp" aria-hidden="true">Earned access</div>
        <div className="eyebrow">{slide.eyebrow}</div>
        <h1>{slide.title}</h1>
        <p>{slide.body}</p>
        <blockquote>{slide.quote}</blockquote>
      </div>
      <div className="split-photo">
        <img src={slide.image} alt="" />
        <div className="photo-caption">
          <span>Quality-controlled</span>
          <strong>Fitness ecosystem</strong>
        </div>
      </div>
    </section>
  );
}

function PillarsSlide({ slide }) {
  return (
    <section className="slide pillars-slide">
      <div className="slide-title-block center">
        <div className="eyebrow">{slide.eyebrow}</div>
        <h1>{slide.title}</h1>
      </div>
      <div className="pillar-centerpiece" aria-hidden="true">
        <div className="pillar-orbit" />
        <div className="pillar-core">
          <span>VØLT</span>
          <strong>Standard</strong>
        </div>
      </div>
      <div className="pillar-grid">
        {slide.pillars.map((pillar, index) => (
          <Motion.div key={pillar.title} custom={index} variants={itemVariants} initial="hidden" animate="visible" className="pillar">
            <pillar.icon size={30} />
            <h3>{pillar.title}</h3>
            <p>{pillar.text}</p>
          </Motion.div>
        ))}
      </div>
      <div className="quote-strip">{slide.quote}</div>
    </section>
  );
}

function TiersSlide({ slide }) {
  return (
    <section className="slide tiers-slide">
      <div className="tier-art" aria-hidden="true">
        <div className="tier-art-line" />
        <span>Listed</span>
        <span>Verified</span>
        <span>Certified</span>
      </div>
      <div className="slide-title-block center">
        <div className="eyebrow">{slide.eyebrow}</div>
        <h1>{slide.title}</h1>
      </div>
      <div className="tier-grid">
        {slide.tiers.map((tier, index) => (
          <Motion.article key={tier.name} custom={index} variants={itemVariants} initial="hidden" animate="visible" className="tier-card">
            <div className="tier-top">
              <tier.icon size={30} />
              <span>Tier {index + 1}</span>
            </div>
            <h2>{tier.name}</h2>
            <p className="tier-label">{tier.label}</p>
            <div className="tier-section">
              <h4>Requirements</h4>
              {tier.requirements.map((item) => <p key={item}>{item}</p>)}
            </div>
            <div className="tier-section gold">
              <h4>What you get</h4>
              {tier.perks.map((item) => <p key={item}>{item}</p>)}
            </div>
          </Motion.article>
        ))}
      </div>
    </section>
  );
}

function BenefitsSlide({ slide }) {
  return (
    <section className="slide benefits-slide">
      <div className="benefit-backdrop" aria-hidden="true">
        <span>Visibility</span>
        <span>Retention</span>
        <span>Positioning</span>
        <span>Clarity</span>
      </div>
      <div className="slide-title-block">
        <div className="eyebrow">{slide.eyebrow}</div>
        <h1>{slide.title}</h1>
      </div>
      <div className="benefit-list">
        {slide.benefits.map((benefit, index) => (
          <Motion.div key={benefit.title} custom={index} variants={itemVariants} initial="hidden" animate="visible" className="benefit-row">
            <div className="benefit-icon"><benefit.icon size={26} /></div>
            <h3>{benefit.title}</h3>
            <p>{benefit.text}</p>
          </Motion.div>
        ))}
      </div>
    </section>
  );
}

function EventSlide({ slide }) {
  return (
    <section className="slide event-slide">
      <div className="community-art">
        <img src={slide.image} alt="" />
        <div className="community-gradient" />
        <div className="community-score-card">
          <span>Member Energy</span>
          <strong>City-wide</strong>
          <p>Gyms stop feeling like isolated rooms. They become teams people want to represent.</p>
        </div>
        <div className="community-ribbon">events / teams / stories / status</div>
      </div>
      <div className="event-copy">
        <div className="eyebrow">{slide.eyebrow}</div>
        <h1>{slide.title}</h1>
        <p>{slide.body}</p>
        <div className="community-events">
          {slide.events.map((event, index) => (
            <Motion.div key={event.title} custom={index} variants={itemVariants} initial="hidden" animate="visible" className="community-event-card">
              <div className="event-date">{event.date}</div>
              <div>
                <span>{event.type}</span>
                <h3>{event.title}</h3>
                <p>{event.gym} · {event.city}</p>
              </div>
            </Motion.div>
          ))}
        </div>
        <div className="stat-stack community-stats">
          {slide.stats.map((stat) => (
            <div key={stat.value}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ScoreRing({ score }) {
  const circumference = 100;
  return (
    <div className="score-ring" style={{ '--score': `${circumference - score}` }}>
      <svg viewBox="0 0 36 36">
        <circle cx="18" cy="18" r="15.9" />
        <circle cx="18" cy="18" r="15.9" />
      </svg>
      <span>{score}</span>
    </div>
  );
}

function GymCard({ gym, onSelect }) {
  const openListing = () => onSelect(gym);

  return (
    <button
      className={`gym-card-preview ${gym.tierKind || 'listed'}`}
      onClick={openListing}
      onMouseDown={openListing}
      aria-label={`Open ${gym.name} listing preview`}
      type="button"
    >
      <div className="gym-image-wrap">
        <img src={gym.image} alt={`${gym.name} gym interior`} />
        {gym.tierKind !== 'listed' && <span className="gym-tier">{gym.tier}</span>}
        <div className="gym-score-chip"><ScoreRing score={gym.score} /> <span>VØLT Standard</span></div>
      </div>
      <div className="gym-card-body">
        <div className="gym-card-title-row">
          <h3>{gym.name}</h3>
          <span><Star size={14} fill="currentColor" />{gym.rating}</span>
        </div>
        <p><MapPin size={14} />{gym.city}</p>
        {gym.tierKind === 'certified' && <div className="award-note">Accelerator cohort award preview</div>}
        {gym.tierKind === 'verified' && <div className="verified-note">Verified operating systems and priority trust placement</div>}
        <div className="tag-row">{gym.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className="view-row">View gym listing <ArrowRight size={15} /></div>
      </div>
    </button>
  );
}

function GymDetail({ gym, onClose }) {
  if (!gym) return null;

  return (
    <Motion.div className="detail-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Motion.div className="detail-sheet" initial={{ y: 40, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 30, scale: 0.98 }}>
        <button className="modal-close" onClick={onClose} type="button" aria-label="Close gym detail"><X size={20} /></button>
        <div className="detail-gallery">
          {gym.gallery.map((image, index) => (
            <img key={image} src={image} alt={`${gym.name} view ${index + 1}`} />
          ))}
        </div>
        <div className="detail-content">
          <div>
            {gym.tierKind !== 'listed' && <div className={`detail-badge ${gym.tierKind || 'listed'}`}>{gym.tier}</div>}
            <h2>{gym.name}</h2>
            <div className="detail-meta">
              <span><MapPin size={15} />{gym.city}</span>
              <span><Star size={15} fill="currentColor" />{gym.rating} · {gym.reviews} reviews</span>
            </div>
            <p>{gym.about}</p>
            {gym.tierKind === 'certified' && (
              <div className="certified-disclaimer">
                VØLT Certified is not publicly launched. This is a preview of the award badge for gyms that complete the VØLT Accelerator cohort and pass final review.
              </div>
            )}
            <div className="detail-highlights">
              {gym.highlights.map((item) => (
                <div key={item}><CheckCircle2 size={17} />{item}</div>
              ))}
            </div>
          </div>
          <aside className="booking-preview">
            <ScoreRing score={gym.score} />
            <h3>{gym.score}/100</h3>
            <span>VØLT Standard</span>
            <button type="button">Get VØLT Pass Access</button>
            <button type="button" className="secondary">Contact Gym Directly</button>
          </aside>
        </div>
      </Motion.div>
    </Motion.div>
  );
}

function ListingsSlide({ slide }) {
  const [selectedGym, setSelectedGym] = useState(null);

  return (
    <section className="slide listings-slide">
      <div className="listing-browser">
        <div className="listing-hero">
          <div>
            <div className="eyebrow">{slide.eyebrow}</div>
            <h1>{slide.title}</h1>
            <p>{slide.subtitle}</p>
          </div>
          <div className="search-pill">
            <div>
              <span>City</span>
              <strong>Anywhere in India</strong>
            </div>
            <div>
              <span>Training style</span>
              <strong>All types</strong>
            </div>
            <button type="button" aria-label="Search"><Search size={18} /></button>
          </div>
        </div>
        <div className="filter-row">
          <span className="active">All states</span>
          <span>VØLT Listed</span>
          <span>VØLT Verified</span>
          <span>Certified Preview</span>
          <span>VØLT Pass Accepted</span>
        </div>
        <div className="listing-top">
          <strong>{slide.listings.length} sample gyms</strong>
          <span>Sort: VØLT Standard Score</span>
        </div>
        <div className="listing-grid">
          {slide.listings.map((gym) => <GymCard key={gym.id} gym={gym} onSelect={setSelectedGym} />)}
        </div>
      </div>
      <AnimatePresence>
        {selectedGym && <GymDetail gym={selectedGym} onClose={() => setSelectedGym(null)} />}
      </AnimatePresence>
    </section>
  );
}

function LaunchSlide({ slide }) {
  return (
    <section className="slide launch-slide">
      <div className="launch-art">
        <div className="launch-orbit orbit-one" />
        <div className="launch-orbit orbit-two" />
        <div className="launch-number">500</div>
        <div className="launch-number-label">founding gyms</div>
        <div className="launch-stamp">By invitation and evaluation</div>
        <div className="city-constellation">
          {slide.cities.map((city, index) => <span key={city} style={{ '--i': index }}>{city}</span>)}
        </div>
      </div>
      <div className="launch-editorial">
        <div className="eyebrow">{slide.eyebrow}</div>
        <h1>{slide.title}</h1>
        <p>{slide.subtitle}</p>
        <div className="launch-path">
          {slide.steps.map((step, index) => (
            <Motion.div key={step.title} custom={index} variants={itemVariants} initial="hidden" animate="visible" className="launch-step">
              <div className="launch-step-icon"><step.icon size={20} /></div>
              <span>0{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </Motion.div>
          ))}
        </div>
        <blockquote>{slide.quote}</blockquote>
      </div>
    </section>
  );
}

function FinalSlide({ slide }) {
  return (
    <section className="slide final-slide">
      <div className="final-art" aria-hidden="true">
        <span>VØLT</span>
      </div>
      <div className="eyebrow">{slide.eyebrow}</div>
      <h1>{slide.title}</h1>
      <p>{slide.subtitle}</p>
      <div className="final-points">
        {slide.points.map((point) => <span key={point}><CheckCircle2 size={16} />{point}</span>)}
      </div>
      <blockquote>{slide.quote}</blockquote>
      <button type="button">{slide.cta}</button>
    </section>
  );
}

function SlideRenderer({ slide }) {
  switch (slide.type) {
    case 'cover':
      return <CoverSlide slide={slide} />;
    case 'statement':
      return <StatementSlide slide={slide} />;
    case 'contrast':
      return <ContrastSlide slide={slide} />;
    case 'splitHero':
      return <SplitHeroSlide slide={slide} />;
    case 'pillars':
      return <PillarsSlide slide={slide} />;
    case 'tiers':
      return <TiersSlide slide={slide} />;
    case 'benefits':
      return <BenefitsSlide slide={slide} />;
    case 'event':
      return <EventSlide slide={slide} />;
    case 'listings':
      return <ListingsSlide slide={slide} />;
    case 'launch':
      return <LaunchSlide slide={slide} />;
    case 'final':
      return <FinalSlide slide={slide} />;
    default:
      return null;
  }
}

function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const currentSlide = slides[currentSlideIndex];
  const progress = useMemo(() => ((currentSlideIndex + 1) / slides.length) * 100, [currentSlideIndex]);

  const goTo = useCallback((nextIndex) => {
    if (nextIndex < 0 || nextIndex >= slides.length) return;
    setDirection(nextIndex > currentSlideIndex ? 1 : -1);
    setCurrentSlideIndex(nextIndex);
  }, [currentSlideIndex]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight') goTo(currentSlideIndex + 1);
      if (event.key === 'ArrowLeft') goTo(currentSlideIndex - 1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex, goTo]);

  return (
    <main className="deck-shell">
      <DeckHeader slide={currentSlide} index={currentSlideIndex} total={slides.length} />
      <div className="progress-track"><div style={{ width: `${progress}%` }} /></div>

      <AnimatePresence initial={false} mode="wait" custom={direction}>
        <Motion.div
          key={currentSlide.id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            rotateY: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
            x: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
            scale: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.28 },
            filter: { duration: 0.48 }
          }}
          className="slide-stage page-turn"
        >
          <SlideRenderer slide={currentSlide} />
        </Motion.div>
      </AnimatePresence>

      <nav className="deck-nav" aria-label="Slide navigation">
        <button type="button" onClick={() => goTo(currentSlideIndex - 1)} disabled={currentSlideIndex === 0} aria-label="Previous slide">
          <ChevronLeft size={22} />
        </button>
        <button type="button" onClick={() => goTo(currentSlideIndex + 1)} disabled={currentSlideIndex === slides.length - 1} aria-label="Next slide">
          <ChevronRight size={22} />
        </button>
      </nav>

      <div className="deck-hint">
        <ArrowLeft size={14} />
        <span>Use arrow keys</span>
        <ArrowRight size={14} />
      </div>
    </main>
  );
}

export default App;
