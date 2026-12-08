import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { usePage } from '../context/PageContext';
import { ProductImage } from '../components/Editorial';

export default function BeadPhotoCarousel() {
  const { beads, motion } = usePage();
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const animate = !reduced && motion.enabled;
  const photos = (duplicate = false) => beads.items.map(bead => (
    <li className="bead-photo-card" key={bead.id}>
      <div className="bead-photo-frame">
        <ProductImage src={bead.img} alt={duplicate ? '' : `${bead.name} Rudraksha`}/>
      </div>
      <p>{bead.name}</p>
    </li>
  ));

  return <section className="bead-photo-section" aria-labelledby="bead-photo-title" data-testid="bead-photo-section">
    <div className="site-container bead-photo-heading">
      <div><p className="eyebrow">THE COMPLETE COMBINATION</p><h2 id="bead-photo-title">Explore all 16 Rudraksha forms</h2></div>
      {animate && <button className="bead-photo-toggle" onClick={() => setPaused(value => !value)} aria-pressed={paused}>
        {paused ? <Play size={16}/> : <Pause size={16}/>}{paused ? 'Play photos' : 'Pause photos'}
      </button>}
    </div>
    <div className={`bead-photo-window ${animate ? 'is-animated' : 'is-static'}`} role="region" tabIndex={0} aria-label="Rudraksha photo gallery. Focus or hover to pause scrolling.">
      <div className={`bead-photo-track ${paused ? 'is-paused' : ''}`}>
        <ul className="bead-photo-group" aria-label="All 16 Rudraksha forms">{photos()}</ul>
        {animate && <ul className="bead-photo-group" aria-hidden="true">{photos(true)}</ul>}
      </div>
    </div>
  </section>;
}
