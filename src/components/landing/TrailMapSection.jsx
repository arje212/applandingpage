import { useState } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix leaflet default icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const createIcon = (emoji, size = 32) => L.divIcon({
  html: `<div style="font-size:${size}px;line-height:1;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.4))">${emoji}</div>`,
  className: '',
  iconAnchor: [size / 2, size / 2],
  popupAnchor: [0, -size / 2],
});

const MOUNTAINS = [
  {
    id: 'pulag',
    name: 'Mt. Pulag',
    location: 'Benguet',
    elevation: '2,922 masl',
    difficulty: 'Moderate',
    image: 'https://media.base44.com/images/public/6a053408a17105150d5670e1/c67fb5976_generated_image.png',
    center: [16.5858, 120.8897],
    trail: [
      [16.561, 120.871], [16.565, 120.876], [16.571, 120.882],
      [16.578, 120.887], [16.583, 120.891], [16.5858, 120.8897],
    ],
    trailColor: '#10b981',
    pois: [
      { pos: [16.561, 120.871], type: 'trailhead', emoji: '🚩', label: 'Ambangeg Trailhead', desc: 'Main jump-off point. Ranger station here.' },
      { pos: [16.571, 120.882], type: 'water', emoji: '💧', label: 'Water Source', desc: 'Fresh spring water. Safe to drink when filtered.' },
      { pos: [16.578, 120.887], type: 'campsite', emoji: '⛺', label: 'Camp 2 Campsite', desc: 'Established campsite. Fits ~30 tents.' },
      { pos: [16.5858, 120.8897], type: 'summit', emoji: '🏔️', label: 'Summit (2,922m)', desc: 'Highest peak in Luzon! Famous cloud sea views.' },
    ],
  },
  {
    id: 'apo',
    name: 'Mt. Apo',
    location: 'Davao',
    elevation: '2,954 masl',
    difficulty: 'Difficult',
    image: 'https://media.base44.com/images/public/6a053408a17105150d5670e1/9fc4bf34e_generated_image.png',
    center: [6.9888, 125.2704],
    trail: [
      [6.9514, 125.2421], [6.958, 125.248], [6.965, 125.254],
      [6.973, 125.261], [6.981, 125.267], [6.9888, 125.2704],
    ],
    trailColor: '#f59e0b',
    pois: [
      { pos: [6.9514, 125.2421], type: 'trailhead', emoji: '🚩', label: 'Kidapawan Trailhead', desc: 'Start of Kidapawan trail. Register here.' },
      { pos: [6.958, 125.248], type: 'water', emoji: '💧', label: 'Mainit Hot Spring', desc: 'Natural hot spring along the trail.' },
      { pos: [6.965, 125.254], type: 'campsite', emoji: '⛺', label: 'Lake Venado Camp', desc: 'Beautiful lake campsite at 2,800m.' },
      { pos: [6.973, 125.261], type: 'water', emoji: '💧', label: 'Water Refill Point', desc: 'Last water source before summit push.' },
      { pos: [6.9888, 125.2704], type: 'summit', emoji: '🏔️', label: 'Summit (2,954m)', desc: "Highest peak in the Philippines! 360° views." },
    ],
  },
  {
    id: 'ulap',
    name: 'Mt. Ulap',
    location: 'Benguet',
    elevation: '1,846 masl',
    difficulty: 'Easy',
    image: 'https://media.base44.com/images/public/6a053408a17105150d5670e1/3dde14708_generated_image.png',
    center: [16.5244, 120.7519],
    trail: [
      [16.508, 120.741], [16.513, 120.745], [16.518, 120.749],
      [16.521, 120.751], [16.5244, 120.7519],
    ],
    trailColor: '#3b82f6',
    pois: [
      { pos: [16.508, 120.741], type: 'trailhead', emoji: '🚩', label: 'Ampucao Trailhead', desc: 'Jump-off point. Parking available.' },
      { pos: [16.513, 120.745], type: 'water', emoji: '💧', label: 'Stream Crossing', desc: 'Seasonal stream. Best during wet season.' },
      { pos: [16.518, 120.749], type: 'campsite', emoji: '⛺', label: 'Grassland Camp', desc: 'Open grassland camping with views.' },
      { pos: [16.5244, 120.7519], type: 'summit', emoji: '🏔️', label: 'Summit (1,846m)', desc: 'Stunning views of Itogon valley and pine forests.' },
    ],
  },
];

function FlyToMountain({ center }) {
  const map = useMap();
  map.flyTo(center, 13, { duration: 1.2 });
  return null;
}

export default function TrailMapSection() {
  const [selected, setSelected] = useState(MOUNTAINS[0]);
  const [flyTarget, setFlyTarget] = useState(null);

  const difficultyColor = { Easy: '#10b981', Moderate: '#f59e0b', Difficult: '#ef4444' };

  const handleSelect = (mt) => {
    setSelected(mt);
    setFlyTarget(mt.center);
  };

  return (
    <section id="trailmap" style={{ padding: '100px 5%', background: '#ffffff' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ display: 'inline-block', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', color: '#10b981', padding: '5px 14px', borderRadius: 50, fontSize: 12, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 14 }}>Trail Maps</div>
          <h2 style={{ fontSize: 'clamp(28px,3.5vw,46px)', fontWeight: 900, letterSpacing: -1.5, color: '#0a0a0a', marginBottom: 12, lineHeight: 1.1 }}>Explore GPS Trail Paths</h2>
          <p style={{ fontSize: 16, color: '#666', maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>Interactive trail maps with GPS paths, campsites, water sources, and trail markers for Philippine mountains.</p>
        </div>

        {/* Mountain selector */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 32 }}>
          {MOUNTAINS.map(mt => (
            <button
              key={mt.id}
              onClick={() => handleSelect(mt)}
              style={{
                padding: '10px 20px', borderRadius: 50, fontSize: 14, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
                background: selected.id === mt.id ? '#10b981' : 'white',
                color: selected.id === mt.id ? 'white' : '#555',
                border: selected.id === mt.id ? '2px solid #10b981' : '2px solid #e5e7eb',
              }}
            >
              🏔️ {mt.name}
            </button>
          ))}
        </div>

        {/* Map + Info layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 24, alignItems: 'start' }}>
          {/* Map */}
          <div style={{ borderRadius: 20, overflow: 'hidden', border: '1px solid #e5e7eb', boxShadow: '0 8px 32px rgba(0,0,0,0.08)', height: 480 }}>
            <MapContainer
              center={selected.center}
              zoom={13}
              style={{ height: '100%', width: '100%' }}
              zoomControl={true}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {flyTarget && <FlyToMountain center={flyTarget} key={flyTarget.toString()} />}
              <Polyline
                positions={selected.trail}
                pathOptions={{ color: selected.trailColor, weight: 4, opacity: 0.85, dashArray: '8,4' }}
              />
              {selected.pois.map((poi, i) => (
                <Marker key={i} position={poi.pos} icon={createIcon(poi.emoji)}>
                  <Popup>
                    <div style={{ minWidth: 160 }}>
                      <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{poi.emoji} {poi.label}</div>
                      <div style={{ fontSize: 12, color: '#555', lineHeight: 1.5 }}>{poi.desc}</div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* Info panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Mountain image */}
            <div style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid #e5e7eb' }}>
              <img src={selected.image} alt={selected.name} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
            </div>

            {/* Mountain info */}
            <div style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 16, padding: '20px 18px' }}>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: '#0a0a0a', marginBottom: 4 }}>{selected.name}</h3>
              <p style={{ fontSize: 13, color: '#888', marginBottom: 12 }}>📍 {selected.location} · {selected.elevation}</p>
              <span style={{ background: difficultyColor[selected.difficulty] + '18', color: difficultyColor[selected.difficulty], border: `1px solid ${difficultyColor[selected.difficulty]}44`, padding: '4px 12px', borderRadius: 50, fontSize: 12, fontWeight: 700 }}>{selected.difficulty}</span>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <div style={{ width: 24, height: 3, background: selected.trailColor, borderRadius: 2 }} />
                  <span style={{ fontSize: 12, color: '#555', fontWeight: 500 }}>GPS Trail Path</span>
                </div>
              </div>
            </div>

            {/* POI Legend */}
            <div style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 16, padding: '18px 18px' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#999', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12 }}>Points of Interest</div>
              {selected.pois.map((poi, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
                  <span style={{ fontSize: 18 }}>{poi.emoji}</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#0a0a0a' }}>{poi.label}</div>
                    <div style={{ fontSize: 11, color: '#888', lineHeight: 1.4 }}>{poi.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 16, padding: '14px 18px' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#999', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>Legend</div>
              {[['🚩','Trailhead'],['⛺','Campsite'],['💧','Water Source'],['🏔️','Summit']].map(([e,l]) => (
                <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, fontSize: 13 }}>
                  <span>{e}</span><span style={{ color: '#555' }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile responsive note */}
        <p style={{ textAlign: 'center', fontSize: 13, color: '#aaa', marginTop: 24 }}>
          📱 Full interactive trail maps available inside the Lakbay Bundok app
        </p>
      </div>
    </section>
  );
}