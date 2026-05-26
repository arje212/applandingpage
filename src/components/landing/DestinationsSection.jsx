import { useState } from 'react';

const GREEN = '#1b5e35';
const GOLD = '#c49a1a';

const DESTINATIONS = [
  {
    id: 'palawan',
    name: 'Palawan',
    tagline: 'Island Paradise',
    region: 'MIMAROPA',
    budget: '₱3,000–₱8,000/day',
    type: 'Beach & Nature',
    difficulty: 'Easy',
    image: 'https://media.base44.com/images/public/6a053408a17105150d5670e1/d178de280_generated_image.png',
    highlights: ['El Nido', 'Coron Island Hopping', 'Underground River', 'Port Barton'],
    desc: 'World-renowned for its crystal-clear lagoons, towering limestone cliffs, and pristine beaches. A bucket-list destination for every Filipino traveler.',
  },
  {
    id: 'boracay',
    name: 'Boracay',
    tagline: 'White Beach Capital',
    region: 'Aklan',
    budget: '₱2,500–₱7,000/day',
    type: 'Beach & Party',
    difficulty: 'Easy',
    image: 'https://media.base44.com/images/public/6a053408a17105150d5670e1/03ada07bb_generated_image.png',
    highlights: ['White Beach', 'Puka Shell Beach', 'Sunset Sailing', 'Station 1 Nightlife'],
    desc: 'The most famous Philippine beach destination. White sand, vibrant nightlife, water sports, and unforgettable sunsets await.',
  },
  {
    id: 'siargao',
    name: 'Siargao',
    tagline: 'Surf Capital of PH',
    region: 'Surigao del Norte',
    budget: '₱2,000–₱5,000/day',
    type: 'Surf & Adventure',
    difficulty: 'Moderate',
    image: 'https://media.base44.com/images/public/6a053408a17105150d5670e1/6bad6c000_generated_image.png',
    highlights: ['Cloud 9 Surf', 'Sugba Lagoon', 'Naked Island', 'Magpupungko Pools'],
    desc: 'The surfing capital of the Philippines. Raw island beauty, laid-back vibes, and world-class waves for every type of traveler.',
  },
];

const difficultyColor = { Easy: '#10b981', Moderate: '#f59e0b', Difficult: '#ef4444' };

export default function DestinationsSection() {
  const [selected, setSelected] = useState(DESTINATIONS[0]);

  return (
    <section id="destinations" style={{ padding: '100px 5%', background: '#ffffff' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ display: 'inline-block', background: 'rgba(27,94,53,0.08)', border: '1px solid rgba(27,94,53,0.25)', color: GREEN, padding: '5px 14px', borderRadius: 50, fontSize: 12, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 14 }}>TOP DESTINATIONS</div>
          <h2 style={{ fontSize: 'clamp(28px,3.5vw,46px)', fontWeight: 900, letterSpacing: -1.5, color: '#0a0a0a', marginBottom: 12, lineHeight: 1.1 }}>Explore Top Philippine Spots</h2>
          <p style={{ fontSize: 16, color: '#666', maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>Discover the best destinations with travel guides, budget tips, and real traveler recommendations.</p>
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 40 }}>
          {DESTINATIONS.map(dest => (
            <button
              key={dest.id}
              onClick={() => setSelected(dest)}
              style={{
                padding: '10px 22px', borderRadius: 50, fontSize: 14, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
                background: selected.id === dest.id ? GREEN : 'white',
                color: selected.id === dest.id ? 'white' : '#555',
                border: selected.id === dest.id ? `2px solid ${GREEN}` : '2px solid #e5e7eb',
              }}
            >
              {dest.name}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 28, alignItems: 'start' }}>
          <div style={{ borderRadius: 24, overflow: 'hidden', border: '1px solid #e5e7eb', boxShadow: '0 8px 40px rgba(0,0,0,0.10)', position: 'relative', height: 480 }}>
            <img src={selected.image} alt={selected.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 55%)' }} />
            <div style={{ position: 'absolute', bottom: 28, left: 28, right: 28 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: GOLD, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>{selected.tagline}</div>
              <div style={{ fontSize: 38, fontWeight: 900, color: '#fff', lineHeight: 1, marginBottom: 8 }}>{selected.name}</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)' }}>{selected.region}</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: '#f8faf9', border: '1px solid #e5e7eb', borderRadius: 18, padding: '22px 20px' }}>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0a0a0a', marginBottom: 6 }}>{selected.name}</h3>
              <p style={{ fontSize: 13, color: '#666', marginBottom: 14, lineHeight: 1.6 }}>{selected.desc}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
                <span style={{ background: 'rgba(27,94,53,0.08)', color: GREEN, border: '1px solid rgba(27,94,53,0.2)', padding: '4px 12px', borderRadius: 50, fontSize: 12, fontWeight: 600 }}>{selected.type}</span>
                <span style={{ background: difficultyColor[selected.difficulty] + '18', color: difficultyColor[selected.difficulty], border: `1px solid ${difficultyColor[selected.difficulty]}44`, padding: '4px 12px', borderRadius: 50, fontSize: 12, fontWeight: 600 }}>{selected.difficulty}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 13, color: '#555', fontWeight: 500 }}>Budget: {selected.budget}</span>
              </div>
            </div>

            <div style={{ background: '#f8faf9', border: '1px solid #e5e7eb', borderRadius: 18, padding: '20px 20px' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#999', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 14 }}>Must-Visit Spots</div>
              {selected.highlights.map((h, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: `linear-gradient(135deg,${GREEN},#4a9e6a)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: 'white', flexShrink: 0 }}>{i + 1}</div>
                  <span style={{ fontSize: 14, fontWeight: 600, color: '#0a0a0a' }}>{h}</span>
                </div>
              ))}
            </div>

            <div style={{ background: `linear-gradient(135deg,${GREEN},#2d7a47)`, borderRadius: 18, padding: '20px', textAlign: 'center' }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'white', marginBottom: 6 }}>Plan your {selected.name} trip</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', marginBottom: 16 }}>Find travel groups, packages and more in the app</div>
              <div style={{ background: GOLD, color: 'white', borderRadius: 50, padding: '10px 24px', fontSize: 13, fontWeight: 700, display: 'inline-block', cursor: 'pointer' }}>Open in MeloTrip</div>
            </div>
          </div>
        </div>

        <p style={{ textAlign: 'center', fontSize: 13, color: '#aaa', marginTop: 28 }}>
          500+ Philippine destinations available inside the MeloTrip app
        </p>
      </div>
    </section>
  );
}