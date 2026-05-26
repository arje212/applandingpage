import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import DestinationsSection from '@/components/landing/DestinationsSection';

const logoUrl = "https://media.base44.com/images/public/6a053408a17105150d5670e1/206ff2221_ChatGPTImageMay21202611_55_56AM.png";
const heroImg = "https://media.base44.com/images/public/6a053408a17105150d5670e1/08a2d5434_generated_image.png";
const friendsImg = "https://media.base44.com/images/public/6a053408a17105150d5670e1/681c3669d_generated_image.png";
const palawanImg = "https://media.base44.com/images/public/6a053408a17105150d5670e1/d178de280_generated_image.png";
const boracayImg = "https://media.base44.com/images/public/6a053408a17105150d5670e1/03ada07bb_generated_image.png";
const siargaoImg = "https://media.base44.com/images/public/6a053408a17105150d5670e1/6bad6c000_generated_image.png";
const lifestyleImg = "https://media.base44.com/images/public/6a053408a17105150d5670e1/bdc697992_generated_image.png";
const coronImg = "https://media.base44.com/images/public/6a053408a17105150d5670e1/bb76b3943_generated_image.png";

const GREEN = '#1b5e35';
const GOLD = '#c49a1a';
const LIGHTGREEN = '#2d7a47';

const screens = [
  { img: "https://media.base44.com/images/public/6a053408a17105150d5670e1/691e8cae0_Screenshot_2026-05-14-17-55-55-71_e22bec925dfa3f6a235bd30a1fbb1725.jpg", label: "Community Feed", desc: "Share travel stories & tips" },
  { img: "https://media.base44.com/images/public/6a053408a17105150d5670e1/b27a4de9f_Screenshot_2026-05-14-17-56-02-47_e22bec925dfa3f6a235bd30a1fbb1725.jpg", label: "Explore Destinations", desc: "500+ Philippine spots" },
  { img: "https://media.base44.com/images/public/6a053408a17105150d5670e1/5a23d7576_Screenshot_2026-05-14-17-56-10-25_e22bec925dfa3f6a235bd30a1fbb1725.jpg", label: "Destination Map", desc: "Interactive travel maps" },
  { img: "https://media.base44.com/images/public/6a053408a17105150d5670e1/e5b4085a6_Screenshot_2026-05-14-17-56-15-91_e22bec925dfa3f6a235bd30a1fbb1725.jpg", label: "Group Trips", desc: "Plan & join trips with friends" },
  { img: "https://media.base44.com/images/public/6a053408a17105150d5670e1/ae43a7643_Screenshot_2026-05-14-17-56-25-24_e22bec925dfa3f6a235bd30a1fbb1725.jpg", label: "Tour Packages", desc: "Book verified travel agencies" },
  { img: "https://media.base44.com/images/public/6a053408a17105150d5670e1/4490143be_Screenshot_2026-05-14-17-56-31-63_e22bec925dfa3f6a235bd30a1fbb1725.jpg", label: "Messages & Chat", desc: "Stay connected with your group" },
  { img: "https://media.base44.com/images/public/6a053408a17105150d5670e1/a0a2a629b_Screenshot_2026-05-14-17-56-36-82_e22bec925dfa3f6a235bd30a1fbb1725.jpg", label: "Traveler Profile", desc: "Track trips & achievements" },
  { img: "https://media.base44.com/images/public/6a053408a17105150d5670e1/34fd4ba42_Screenshot_2026-05-14-17-58-38-83_e22bec925dfa3f6a235bd30a1fbb1725.jpg", label: "Travel Roadmaps", desc: "Plan your bucket list" },
];

const features = [
  { icon: "M", title: "Explore 500+ Destinations", desc: "Browse Philippine spots with ratings, maps, budgets, and real traveler reviews.", img: palawanImg },
  { icon: "P", title: "Group Trip Planning", desc: "Create or join group trips, set itineraries, and coordinate with your barkada.", img: friendsImg },
  { icon: "A", title: "Book Verified Agencies", desc: "Find trusted travel agencies, compare tour packages, and book directly in-app.", img: lifestyleImg },
  { icon: "M", title: "Real-time Messaging", desc: "Stay connected with your travel crew before, during, and after every trip.", img: boracayImg },
  { icon: "B", title: "XP & Travel Badges", desc: "Earn badges, level up your profile, and climb the national traveler leaderboard.", img: siargaoImg },
  { icon: "L", title: "Packing Lists", desc: "Never forget anything. Create trip-specific checklists for every destination.", img: coronImg },
];

export default function LandingPage() {
  const fadeRefs = useRef([]);
  const scrollRef = useRef(null);

  // Drag-to-scroll state
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('mt-visible'); }),
      { threshold: 0.1 }
    );
    fadeRefs.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const addRef = (el) => { if (el && !fadeRefs.current.includes(el)) fadeRefs.current.push(el); };
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  // Arrow scroll handlers
  const scrollScreens = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 680, behavior: 'smooth' });
    }
  };

  // Mouse drag-to-scroll handlers
  const onMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
    scrollRef.current.style.cursor = 'grabbing';
  };
  const onMouseLeave = () => {
    isDragging.current = false;
    if (scrollRef.current) scrollRef.current.style.cursor = 'grab';
  };
  const onMouseUp = () => {
    isDragging.current = false;
    if (scrollRef.current) scrollRef.current.style.cursor = 'grab';
  };
  const onMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#ffffff', color: '#0a0a0a', overflowX: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        .mt-fade { opacity:0; transform:translateY(28px); transition:opacity 0.7s ease, transform 0.7s ease; }
        .mt-visible { opacity:1 !important; transform:translateY(0) !important; }
        .mt-card:hover { transform:translateY(-5px) !important; border-color:${GREEN} !important; box-shadow:0 16px 48px rgba(27,94,53,0.15) !important; }
        .mt-btn-primary:hover { transform:translateY(-2px); box-shadow:0 12px 32px rgba(27,94,53,0.5) !important; }
        .mt-btn-secondary:hover { background:#f0f4f1 !important; }
        .mt-store:hover { transform:translateY(-3px); box-shadow:0 12px 32px rgba(0,0,0,0.25) !important; }
        .mt-nav-link:hover { color:${GREEN} !important; }
        .mt-footer-link:hover { color:${GOLD} !important; }
        .mt-screen:hover { transform:scale(1.03) translateY(-4px) !important; }
        .scroll-screens::-webkit-scrollbar { display:none; }
        .scroll-screens { -ms-overflow-style:none; scrollbar-width:none; }
        .mt-dest-card:hover { transform:translateY(-6px) !important; box-shadow:0 20px 60px rgba(0,0,0,0.2) !important; }
        .mt-arrow-btn:hover { background:rgba(255,255,255,0.25) !important; transform:scale(1.1); }
      `}</style>

      {/* NAV */}
      <nav style={{ position:'fixed', top:0, left:0, right:0, zIndex:100, padding:'10px 5%', display:'flex', alignItems:'center', justifyContent:'space-between', background:'rgba(255,255,255,0.97)', backdropFilter:'blur(16px)', borderBottom:'1px solid #e5e7eb' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <img src={logoUrl} alt="MeloTrip" style={{ width:42, height:42, objectFit:'contain' }} />
          <span style={{ fontSize:18, fontWeight:800, color:'#0a0a0a' }}>Melo<span style={{ color:GREEN }}>Trip</span></span>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:20 }}>
          {[['features','Features'],['screenshots','Screenshots'],['destinations','Destinations'],['how','How It Works']].map(([id,label]) => (
            <button key={id} className="mt-nav-link" onClick={() => scrollTo(id)} style={{ background:'none', border:'none', color:'#666', fontSize:14, fontWeight:500, cursor:'pointer', transition:'color 0.2s', display:'none' }}>{label}</button>
          ))}
          <button onClick={() => scrollTo('download')} style={{ background:GREEN, color:'white', border:'none', padding:'9px 22px', borderRadius:50, fontSize:13, fontWeight:700, cursor:'pointer', boxShadow:`0 4px 15px rgba(27,94,53,0.35)` }}>Get the App</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ position:'relative', minHeight:'100vh', display:'flex', alignItems:'center', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, backgroundImage:`url(${heroImg})`, backgroundSize:'cover', backgroundPosition:'center', filter:'brightness(0.35)' }} />
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg, rgba(255,255,255,0.93) 0%, rgba(255,255,255,0.75) 45%, rgba(255,255,255,0.15) 100%)' }} />
        <div style={{ position:'relative', zIndex:10, maxWidth:1200, margin:'0 auto', padding:'130px 5% 90px', width:'100%' }}>
          <div style={{ maxWidth:700 }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:`rgba(27,94,53,0.08)`, border:`1px solid rgba(27,94,53,0.25)`, borderRadius:50, padding:'6px 16px', fontSize:13, fontWeight:600, color:GREEN, marginBottom:24 }}>Made for Filipino Travelers</div>
            <h1 style={{ fontSize:'clamp(38px,5.5vw,72px)', fontWeight:900, lineHeight:1.05, letterSpacing:-2, marginBottom:18, color:'#0a0a0a' }}>
              Your Ultimate<br />
              <span style={{ background:`linear-gradient(135deg,${GREEN},${GOLD})`, WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Travel Companion</span>
            </h1>
            <p style={{ fontSize:18, lineHeight:1.75, color:'#555', marginBottom:14, maxWidth:560 }}>
              Explore destinations, plan group trips, book verified agencies, earn travel badges, and connect with a thriving community of Filipino travelers — all in one free app.
            </p>
            <p style={{ fontSize:15, color:GREEN, fontWeight:600, marginBottom:36 }}>Already used by real travelers across the Philippines</p>
            <div style={{ display:'flex', gap:14, flexWrap:'wrap', marginBottom:52 }}>
              <button className="mt-btn-primary" onClick={() => scrollTo('download')} style={{ display:'inline-flex', alignItems:'center', gap:10, background:GREEN, color:'white', border:'none', padding:'16px 32px', borderRadius:50, fontSize:16, fontWeight:700, cursor:'pointer', boxShadow:`0 6px 24px rgba(27,94,53,0.35)`, transition:'transform 0.2s,box-shadow 0.2s' }}>
                Download Free
              </button>
              <button className="mt-btn-secondary" onClick={() => scrollTo('screenshots')} style={{ display:'inline-flex', alignItems:'center', gap:10, background:'white', border:'2px solid #e5e7eb', color:'#0a0a0a', padding:'16px 32px', borderRadius:50, fontSize:16, fontWeight:600, cursor:'pointer', transition:'background 0.2s' }}>
                See the App
              </button>
            </div>
            <div style={{ display:'flex', gap:40, flexWrap:'wrap' }}>
              {[['500+','Destinations'],['10K+','Travelers'],['200+','Agencies'],['Free','Forever']].map(([n,l]) => (
                <div key={l}>
                  <div style={{ fontSize:28, fontWeight:900, color:'#0a0a0a', lineHeight:1, marginBottom:4 }}><span style={{ color:GREEN }}>{n}</span></div>
                  <div style={{ fontSize:12, color:'#999', fontWeight:500 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SCREENSHOTS */}
      <section id="screenshots" style={{ padding:'80px 0', background:'#0a0a0a', overflow:'hidden' }}>
        {/* Header + Arrow Buttons */}
        <div style={{ maxWidth:1200, margin:'0 auto', padding:'0 5%', marginBottom:48, display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:16 }}>
          <div>
            <div style={{ display:'inline-block', background:`rgba(196,154,26,0.15)`, border:`1px solid rgba(196,154,26,0.4)`, color:GOLD, padding:'5px 14px', borderRadius:50, fontSize:12, fontWeight:700, letterSpacing:1, textTransform:'uppercase', marginBottom:14 }}>Real App Live Now</div>
            <h2 style={{ fontSize:'clamp(28px,3.5vw,46px)', fontWeight:900, letterSpacing:-1.5, color:'#ffffff', marginBottom:12, lineHeight:1.1 }}>See What's Inside</h2>
            <p style={{ fontSize:16, color:'#aaa', maxWidth:480 }}>These are actual screenshots from the MeloTrip app — no mockups, no demos.</p>
          </div>
          {/* Arrow Buttons */}
          <div style={{ display:'flex', gap:10, flexShrink:0 }}>
            <button
              className="mt-arrow-btn"
              onClick={() => scrollScreens(-1)}
              style={{ width:44, height:44, borderRadius:'50%', border:'1px solid rgba(255,255,255,0.2)', background:'rgba(255,255,255,0.1)', color:'white', fontSize:18, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', transition:'background 0.2s,transform 0.2s' }}
            >‹</button>
            <button
              className="mt-arrow-btn"
              onClick={() => scrollScreens(1)}
              style={{ width:44, height:44, borderRadius:'50%', border:'1px solid rgba(255,255,255,0.2)', background:'rgba(255,255,255,0.1)', color:'white', fontSize:18, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', transition:'background 0.2s,transform 0.2s' }}
            >›</button>
          </div>
        </div>

        {/* Scrollable Row */}
        <div
          ref={(el) => { scrollRef.current = el; addRef(el); }}
          className="mt-fade scroll-screens"
          onMouseDown={onMouseDown}
          onMouseLeave={onMouseLeave}
          onMouseUp={onMouseUp}
          onMouseMove={onMouseMove}
          style={{
            display:'flex',
            gap:16,
            paddingLeft:'5%',
            paddingRight:'5%',
            overflowX:'auto',
            paddingBottom:16,
            width:'100%',
            boxSizing:'border-box',
            WebkitOverflowScrolling:'touch',
            cursor:'grab',
            userSelect:'none',
          }}
        >
          {screens.map((s, i) => (
            <div key={i} className="mt-screen" style={{ flexShrink:0, width:200, transition:'transform 0.3s' }}>
              <div style={{ borderRadius:24, overflow:'hidden', border:'3px solid rgba(255,255,255,0.1)', boxShadow:'0 20px 60px rgba(0,0,0,0.5)' }}>
                <img src={s.img} alt={s.label} draggable="false" style={{ width:'100%', display:'block', height:380, objectFit:'cover', objectPosition:'top', pointerEvents:'none' }} />
              </div>
              <div style={{ marginTop:12, textAlign:'center' }}>
                <div style={{ fontSize:13, fontWeight:700, color:'#ffffff', marginBottom:3 }}>{s.label}</div>
                <div style={{ fontSize:11, color:'#888' }}>{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{ padding:'100px 5%', background:'#f8faf9' }}>
        <div style={{ maxWidth:1200, margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:64 }}>
            <div style={{ display:'inline-block', background:`rgba(27,94,53,0.08)`, border:`1px solid rgba(27,94,53,0.25)`, color:GREEN, padding:'5px 14px', borderRadius:50, fontSize:12, fontWeight:700, letterSpacing:1, textTransform:'uppercase', marginBottom:14 }}>Features</div>
            <h2 style={{ fontSize:'clamp(28px,3.5vw,46px)', fontWeight:900, letterSpacing:-1.5, color:'#0a0a0a', marginBottom:14, lineHeight:1.1 }}>Everything a Traveler Needs</h2>
            <p style={{ fontSize:16, lineHeight:1.7, color:'#666', maxWidth:480, margin:'0 auto' }}>From your first road trip to exploring hidden gems — we've got you covered every step of the way.</p>
          </div>
          <div ref={addRef} className="mt-fade" style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:24 }}>
            {features.map((f) => (
              <div key={f.title} className="mt-card" style={{ background:'white', border:'1px solid #e5e7eb', borderRadius:20, overflow:'hidden', transition:'transform 0.3s,border-color 0.3s,box-shadow 0.3s', cursor:'default' }}>
                <img src={f.img} alt={f.title} style={{ width:'100%', height:160, objectFit:'cover' }} />
                <div style={{ padding:'24px 20px' }}>
                  <div style={{ width:48, height:48, borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, marginBottom:12, background:`rgba(27,94,53,0.06)`, border:`1px solid rgba(27,94,53,0.15)` }}>{f.icon}</div>
                  <div style={{ fontSize:17, fontWeight:700, color:'#0a0a0a', marginBottom:8 }}>{f.title}</div>
                  <p style={{ fontSize:14, lineHeight:1.7, color:'#666' }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding:'80px 5%', background:'#ffffff' }}>
        <div style={{ maxWidth:1200, margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:48 }}>
            <h2 style={{ fontSize:'clamp(24px,3vw,38px)', fontWeight:900, letterSpacing:-1, color:'#0a0a0a', marginBottom:10 }}>Loved by Filipino Travelers</h2>
          </div>
          <div ref={addRef} className="mt-fade" style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:20 }}>
            {[
              { quote: '"Grabe ang ganda ng MeloTrip! Nakahanap na ako ng travel buddy at nakapag-book ng agency in minutes. Perfect para sa Pinoy travelers!"', name: 'Jessa R.', loc: 'Manila, 22 trips', stars: 5 },
              { quote: '"Yung explore feature is so useful. Lahat ng info ng destination nandoon na - budget, tips, reviews. Hindi na kailangan mag-Google pa!"', name: 'Mark T.', loc: 'Cebu, 15 trips', stars: 5 },
              { quote: '"Ang group trip planning is a game changer. Dati, Messenger group chat lang kami. Ngayon organized na lahat ng itinerary!"', name: 'Cheska M.', loc: 'Davao, 30 trips', stars: 5 },
            ].map((r, i) => (
              <div key={i} style={{ background:'#f8faf9', border:'1px solid #e5e7eb', borderRadius:20, padding:'28px 24px' }}>
                <div style={{ fontSize:13, color:GOLD, marginBottom:12, letterSpacing:2 }}>{'★'.repeat(r.stars)}</div>
                <p style={{ fontSize:15, lineHeight:1.7, color:'#333', marginBottom:16, fontStyle:'italic' }}>{r.quote}</p>
                <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                  <div style={{ width:36, height:36, borderRadius:'50%', background:`linear-gradient(135deg,${GREEN},#4a9e6a)`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, fontWeight:700, color:'white' }}>{r.name[0]}</div>
                  <div>
                    <div style={{ fontSize:13, fontWeight:700, color:'#0a0a0a' }}>{r.name}</div>
                    <div style={{ fontSize:11, color:'#999' }}>{r.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS MAP */}
      <DestinationsSection />

      {/* HOW IT WORKS */}
      <section id="how" style={{ padding:'100px 5%', background:'#f8faf9' }}>
        <div style={{ maxWidth:1200, margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:64 }}>
            <div style={{ display:'inline-block', background:`rgba(27,94,53,0.08)`, border:`1px solid rgba(27,94,53,0.25)`, color:GREEN, padding:'5px 14px', borderRadius:50, fontSize:12, fontWeight:700, letterSpacing:1, textTransform:'uppercase', marginBottom:14 }}>How It Works</div>
            <h2 style={{ fontSize:'clamp(28px,3.5vw,46px)', fontWeight:900, letterSpacing:-1.5, color:'#0a0a0a', marginBottom:14, lineHeight:1.1 }}>Start Traveling in 4 Steps</h2>
          </div>
          <div ref={addRef} className="mt-fade" style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:28 }}>
            {[
              { n:'1', e:'A', t:'Download Free', d:'Get MeloTrip on Android or iOS. Zero cost, zero catch.' },
              { n:'2', e:'B', t:'Create Your Profile', d:'Set your travel style, choose dream destinations, and join the community.' },
              { n:'3', e:'C', t:'Explore & Plan', d:'Browse destinations, check budget guides, join a group trip, or book an agency.' },
              { n:'4', e:'D', t:'Travel & Share', d:'Visit your destination, earn travel badges, and inspire others with your story.' },
            ].map(s => (
              <div key={s.n} style={{ textAlign:'center', padding:'36px 24px', background:'white', borderRadius:24, border:'1px solid #e5e7eb' }}>
                <div style={{ fontSize:32, marginBottom:12 }}>{s.e}</div>
                <div style={{ width:36, height:36, background:`linear-gradient(135deg,${GREEN},#4a9e6a)`, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, fontWeight:900, color:'white', margin:'0 auto 16px', boxShadow:`0 6px 18px rgba(27,94,53,0.3)` }}>{s.n}</div>
                <div style={{ fontSize:16, fontWeight:700, color:'#0a0a0a', marginBottom:8 }}>{s.t}</div>
                <p style={{ fontSize:13, color:'#666', lineHeight:1.7 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ANNOUNCEMENT BANNER */}
      <section style={{ padding: '48px 5%', background: 'linear-gradient(135deg, #fffbeb, #fef3c7)', borderTop: '1px solid #fde68a', borderBottom: '1px solid #fde68a' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fbbf24', color: 'white', padding: '5px 16px', borderRadius: 50, fontSize: 12, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 16 }}>App Update</div>
          <h3 style={{ fontSize: 'clamp(20px,2.5vw,30px)', fontWeight: 900, color: '#78350f', marginBottom: 12, letterSpacing: -0.5 }}>Currently Available: Mountains</h3>
          <p style={{ fontSize: 15, color: '#92400e', lineHeight: 1.7, maxWidth: 560, margin: '0 auto 20px' }}>
            The MeloTrip app currently covers <strong>Philippine mountain destinations</strong> — trail guides, hiking groups, packing lists, and more. We are actively developing <strong>Beach, Island, City, and Cultural destinations</strong> which will be rolling out soon!
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            {[['Mountains', 'Available Now', '#10b981'], ['Beaches', 'Coming Soon', '#f59e0b'], ['Islands', 'Coming Soon', '#f59e0b'], ['Cities', 'Coming Soon', '#f59e0b']].map(([label, status, color]) => (
              <div key={label} style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: 12, padding: '10px 20px', minWidth: 110 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#0a0a0a', marginBottom: 4 }}>{label}</div>
                <div style={{ fontSize: 11, fontWeight: 600, color: color }}>{status}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOWNLOAD CTA */}
      <section id="download" style={{ padding:'100px 5%', textAlign:'center', background:'#0a0a0a', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, backgroundImage:`url(${heroImg})`, backgroundSize:'cover', backgroundPosition:'center', opacity:0.12 }} />
        <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', width:700, height:700, background:`radial-gradient(circle,rgba(27,94,53,0.2),transparent 70%)`, pointerEvents:'none' }} />
        <div style={{ maxWidth:700, margin:'0 auto', position:'relative', zIndex:1 }}>
          <h2 style={{ fontSize:'clamp(34px,4.5vw,58px)', fontWeight:900, color:'#ffffff', letterSpacing:-2, marginBottom:16, lineHeight:1.1 }}>Ready to Explore Your Next Destination?</h2>
          <p style={{ fontSize:17, color:'#aaa', marginBottom:48, maxWidth:460, marginLeft:'auto', marginRight:'auto', lineHeight:1.7 }}>Join thousands of Filipino travelers already using MeloTrip. Download free, forever.</p>
          <div style={{ display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap', marginBottom:32 }}>
            <a
              href="/melotrip.apk"
              download="MeloTrip.apk"
              className="mt-store"
              style={{ display:'inline-flex', alignItems:'center', gap:12, background:'white', color:'#111', padding:'14px 28px', borderRadius:16, textDecoration:'none', fontWeight:700, transition:'transform 0.2s,box-shadow 0.2s', minWidth:200, boxShadow:'0 4px 20px rgba(0,0,0,0.4)', cursor:'pointer' }}
            >
              <span style={{ fontSize:28 }}>🤖</span>
              <span style={{ textAlign:'left' }}>
                <span style={{ display:'block', fontSize:10, fontWeight:500, color:'#666', textTransform:'uppercase', letterSpacing:0.5, marginBottom:2 }}>Download for</span>
                <span style={{ display:'block', fontSize:16, fontWeight:800, color:'#111' }}>Android APK</span>
              </span>
            </a>
          </div>
          <p style={{ fontSize:13, color:'#666' }}>
            Free. Available in the Philippines.{' '}
            <a
              href="https://mail.google.com/mail/?view=cm&to=raybhudz90@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color:GOLD, textDecoration:'none' }}
            >
              Contact us
            </a>
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding:'48px 5% 32px', borderTop:'1px solid #1a1a1a', background:'#0a0a0a' }}>
        <div style={{ maxWidth:1200, margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:16 }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <img src={logoUrl} alt="MeloTrip" style={{ width:36, height:36, objectFit:'contain' }} />
            <span style={{ fontSize:16, fontWeight:800, color:'#ffffff' }}>Melo<span style={{ color:GOLD }}>Trip</span></span>
          </div>
          <div style={{ display:'flex', gap:24 }}>
            {['Features','How It Works','Download'].map(l => (
              <a key={l} href="#" className="mt-footer-link" style={{ fontSize:13, color:'#666', textDecoration:'none', transition:'color 0.2s' }}>{l}</a>
            ))}
          </div>
          <p style={{ fontSize:13, color:'#555' }}>Copyright 2026 MeloTrip. Made for Filipino Travelers.</p>
        </div>
      </footer>
    </div>
  );
}