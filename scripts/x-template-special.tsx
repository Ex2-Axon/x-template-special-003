import React, { useState, useEffect } from 'react';

// Interfaces for our pristine properties
interface PristineProperty {
  id: string;
  name: string;
  category: 'monolith' | 'sanctuary' | 'penthouse';
  description: string;
  price: string;
  location: string;
  airPurity: string; // e.g. "99.997% HEPA-14"
  symmetryRatio: string; // e.g. "1:1.618 Golden Ratio"
  dimensions: string;
  features: string[];
  image: string;
  videoUrl: string;
  hygieneRating: number; // always 100%
}

export default function App() {
  // Navigation & Filtering States
  const [activeTab, setActiveTab] = useState<'all' | 'monolith' | 'sanctuary' | 'penthouse'>('all');
  const [selectedProperty, setSelectedProperty] = useState<PristineProperty | null>(null);
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  // Interactive Sanctum Health & Purity Calculator States
  const [airCycles, setAirCycles] = useState<number>(12); // cycles per hour
  const [sunlightHours, setSunlightHours] = useState<number>(8); // average daily hours
  const [dustShieldLevel, setDustShieldLevel] = useState<number>(3); // 1-5 level of electrostatic shield

  // Sanitized Inspection Booking States
  const [bookingForm, setBookingForm] = useState({ fullName: '', contactAura: '', visitDate: '', pledgeCleanliness: false });
  const [isBooked, setIsBooked] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  // Self-Cleaning Air Quality Ambient Display Mode
  const [activePurifierMode, setActivePurifierMode] = useState<boolean>(true);

  const pristineProperties: PristineProperty[] = [
    {
      id: 'pristine-1',
      name: 'The Alabaster Monolith',
      category: 'monolith',
      description: 'คฤหาสน์หินอ่อนสีขาวบริสุทธิ์ไร้รอยต่อ โครงสร้างได้รับการปรับแต่งตามหลักเรขาคณิตสมมาตรขั้นสูงสุด ปราศจากมุมสะสมฝุ่น ติดตั้งเทคโนโลยีม่านอากาศแรงดันบวกป้องกันฝุ่นละอองจากภายนอก 100%',
      price: '120,000,000 THB',
      location: 'Symmetric Hills, Zone A',
      airPurity: '99.999% Zero-Dust Shield',
      symmetryRatio: '1:1.618 Absolute Symmetry',
      dimensions: '1,450 SQ.M.',
      features: ['ระบบกรองอากาศคาร์บอนระดับการแพทย์', 'ผนังหินกระจกกระจายแสงธรรมชาติ', 'สระน้ำเกลือไอออนขจัดสารพิษ', 'หุ่นยนต์ดูแลความสะอาดอัตโนมัติรอบด้าน'],
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-with-minimalist-design-and-white-furniture-40330-large.mp4',
      hygieneRating: 100
    },
    {
      id: 'pristine-2',
      name: 'The Luminescent Sanctuary',
      category: 'sanctuary',
      description: 'วิหารพักผ่อนส่วนตัวที่ห้อมล้อมด้วยระบบกระจกใสเคลือบสารนาโนอัจฉริยะ ทำความสะอาดตัวเองได้เมื่อสัมผัสแสงแดด ภายในควบคุมอุณหภูมิและความชื้นสัมพัทธ์ที่ 50% ตลอดปี ป้องกันแบคทีเรียและเชื้อราทุกชนิด',
      price: '185,000,000 THB',
      location: 'Pure-Air Coastline, Sector 1',
      airPurity: '99.997% Ultra HEPA',
      symmetryRatio: '1:1.000 Perfect Balance',
      dimensions: '2,100 SQ.M.',
      features: ['กระจกบานใหญ่ระบบกระจายแสงยูวีฆ่าเชื้อ', 'สวนพฤกษศาสตร์ควบคุมละอองเกสร', 'ห้องอาบน้ำแร่ประจุลบบำบัดผิวพรรณ', 'ระบบทำความสะอาดท่อน้ำปราศจากคลอรีน'],
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-modern-white-living-room-with-sofa-41584-large.mp4',
      hygieneRating: 100
    },
    {
      id: 'pristine-3',
      name: 'The Platinum Glass Penthouse',
      category: 'penthouse',
      description: 'ห้องเพนท์เฮาส์ระนาบระเบียงกว้างพิเศษ ออกแบบเรียงตัวตามทิศทางลมธรรมชาติเพื่อการถ่ายเทหมุนเวียนอากาศอันสะอาดสดชื่น อัญเชิญแสงสว่างส่องทั่วถึงทุกตารางนิ้ว ขจัดมุมอับทึบอย่างสมบูรณ์แบบ',
      price: '95,000,000 THB',
      location: 'Metropolitan Clean-Air Hub',
      airPurity: '99.995% Plasma-Wave',
      symmetryRatio: '1:1.618 Aesthetic Golden',
      dimensions: '980 SQ.M.',
      features: ['ระบบพ่นสเปรย์ฆ่าเชื้อโรคแบบแสงอัตโนมัติ', 'ชุดครัวสเตนเลสสตีลเกรดสุญญากาศ', 'ห้องสปาและดีท็อกซ์พลังงานสั่นสะเทือน', 'เครื่องควบคุมความชื้นอัจฉริยะแยกจุด'],
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-camera-moving-through-a-modern-white-living-room-41585-large.mp4',
      hygieneRating: 100
    }
  ];

  const filteredProperties = activeTab === 'all'
    ? pristineProperties
    : pristineProperties.filter(p => p.category === activeTab);

  // Dynamic Purity Score calculations based on pristine meters
  const airQualityPercentage = Math.min(100, Math.round(90 + (airCycles * 0.5) + (dustShieldLevel * 1.5)));
  const totalScore = ((airQualityPercentage + 100 + (sunlightHours * 1.2)) / 2.1).toFixed(3);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleBookInspection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.fullName || !bookingForm.contactAura || !bookingForm.pledgeCleanliness) return;

    setIsProcessing(true);
    setTimeout(() => {
      setIsBooked(true);
      setIsProcessing(false);
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B] font-sans selection:bg-[#E2E8F0] selection:text-[#0F172A] overflow-x-hidden relative">

      {/* Floating Pristine Aesthetic Rings / Geometric Grid */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-100/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-amber-50/50 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[600px] h-[600px] bg-slate-100/60 rounded-full blur-[150px] pointer-events-none" />

      {/* Modern High-End Grid Wireframe Lines to represent perfect alignment */}
      <div className="hidden lg:block fixed inset-6 border border-slate-200/50 rounded-2xl pointer-events-none z-50">
        <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-slate-300" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-slate-300" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-slate-300" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-slate-300" />
        <div className="absolute top-1/2 right-4 -translate-y-1/2 text-[9px] text-slate-400 font-mono tracking-widest uppercase rotate-90 origin-right">
          ABSOLUTE PURE GEOMETRY & ORDER
        </div>
      </div>

      {/* Elite Crystal Header */}
      <nav className="relative z-40 border-b border-slate-200/60 bg-white/70 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* Symmetrical Monogram Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-200 via-white to-sky-200 p-[1.5px] flex items-center justify-center shadow-sm">
              <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                <span className="text-amber-500 text-xs font-bold font-serif">✧</span>
              </div>
            </div>
            <div>
              <span className="text-lg font-bold tracking-[0.2em] text-slate-900 font-serif">
                VALERIA
              </span>
              <span className="block text-[8px] tracking-[0.35em] text-amber-600 font-mono uppercase font-bold">PRISTINE REALM</span>
            </div>
          </div>

          {/* Symmetrical Navigation Links */}
          <div className="hidden md:flex items-center gap-10 text-[11px] font-mono tracking-widest text-slate-600">
            <a href="#properties" className="hover:text-amber-600 transition-colors">01. THE LISTINGS</a>
            <a href="#hygiene" className="hover:text-amber-600 transition-colors">02. PURITY METRIC</a>
            <a href="#founder" className="hover:text-amber-600 transition-colors">03. ARCHITECT OF HYGIENE</a>
            <a href="#booking" className="hover:text-amber-600 transition-colors">04. BOOK SANCTUM</a>
          </div>

          {/* Air Filter System Indicator Active */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActivePurifierMode(!activePurifierMode)}
              className={`px-3 py-1.5 rounded-full border text-[9px] font-mono tracking-widest transition-all duration-300 ${
                activePurifierMode 
                  ? 'bg-sky-50 text-sky-600 border-sky-200 shadow-sm shadow-sky-100' 
                  : 'bg-slate-100 text-slate-400 border-slate-200'
              }`}
            >
              <span className="inline-block w-1.5 h-1.5 bg-sky-500 rounded-full animate-ping mr-1.5 align-middle" />
              AIR FILTRATION: {activePurifierMode ? '100% STERILE' : 'STANDBY'}
            </button>
          </div>

        </div>
      </nav>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 relative z-10">

        {/* Ambient purification banner */}
        {activePurifierMode && (
          <div className="mb-8 p-3.5 bg-gradient-to-r from-sky-50/50 via-white to-amber-50/30 border border-slate-200/50 rounded-xl text-center text-xs font-mono text-slate-600 shadow-sm flex items-center justify-center gap-2 animate-pulse">
            <span>✨</span>
            <span>สภาพแวดล้อมได้รับการฆ่าเชื้อด้วยประจุไออนลบและระบบรังสียูวีซีความเข้มข้นต่ำเรียบร้อยแล้ว</span>
            <span>✨</span>
          </div>
        )}

        {/* Hero Section: Symmetrical Architecture Concept */}
        <section className="relative my-10 rounded-2xl border border-slate-200/60 bg-white p-8 md:p-16 overflow-hidden shadow-sm">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-amber-100/25 to-transparent rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            
            {/* Left Column: Exquisite Text Copy on Order and Purity */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[10px] font-mono text-amber-700 font-bold tracking-wider">
                ✧ THE ABSOLUTE ORDER ✧
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold font-serif leading-tight tracking-wide text-slate-900">
                วิหารแห่งแสง <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-400">
                  และความเป็นระเบียบอันไร้ที่ติ
                </span>
              </h1>

              <p className="text-slate-500 leading-relaxed text-sm md:text-base">
                ยินดีต้อนรับสู่สวรรค์แห่งความสะอาดสมบูรณ์แบบ แหล่งรวมพื้นที่อยู่อาศัยที่ได้รับการออกแบบมาเพื่อผู้รักสุขอนามัย ความเป็นระเบียบสมมาตร และเทคโนโลยีขจัดฝุ่นละอองในระดับอณู ทุกขั้นตอนการคัดเลือกนำทีมโดยผู้บริหารหญิงจอมเพอร์เฟ็กต์ เพื่อมอบความบริสุทธิ์สูงสุดให้กับชีวิตคุณ
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <a 
                  href="#properties" 
                  className="px-6 py-3 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-mono tracking-widest uppercase rounded transition-all shadow-md shadow-slate-200"
                >
                  เปิดทำเนียบอสังหาฯ สะอาดสูงสุด
                </a>
                <a 
                  href="#hygiene" 
                  className="px-6 py-3 border border-slate-200 hover:bg-slate-50 text-slate-700 font-mono text-xs tracking-widest uppercase rounded transition-all"
                >
                  วิเคราะห์เครื่องวัดความบริสุทธิ์
                </a>
              </div>
            </div>

            {/* Right Column: Interactive Air Purity Circle Gauge */}
            <div className="relative flex justify-center items-center">
              <div className="relative w-full max-w-[380px] h-[380px] bg-gradient-to-tr from-sky-50 via-white to-amber-50/50 rounded-3xl p-6 border border-slate-200/80 shadow-md flex flex-col justify-between">
                
                <div className="text-center text-[10px] font-mono text-slate-400 tracking-widest">
                  AIR QUALITY CONTROL SYSTEM
                </div>

                {/* Symmetrical Circle Indicator with glowing effect */}
                <div className="my-auto flex flex-col items-center justify-center">
                  <div className="w-36 h-36 rounded-full bg-white border-4 border-double border-amber-300/60 flex items-center justify-center shadow-lg shadow-sky-100 relative">
                    <div className="absolute inset-2 rounded-full border border-dashed border-sky-200 animate-[spin_40s_linear_infinite]" />
                    <div className="text-center z-10">
                      <span className="block text-[10px] font-mono text-sky-500 tracking-wider">PM 2.5</span>
                      <span className="text-3xl font-serif font-bold text-slate-800">0.0</span>
                      <span className="block text-[8px] font-mono text-slate-400 uppercase mt-0.5">AQI PERFECT</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 font-serif italic mt-4 text-center">
                    "ไร้ฝุ่นละออง ปราศจากเชื้อไวรัส นำมาซึ่งความผ่อนคลายที่แท้จริง"
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-center text-[10px] font-mono pt-4 border-t border-slate-100">
                  <div className="border-r border-slate-100">
                    <span className="text-slate-400 block">HUMIDITY</span>
                    <span className="text-slate-700 font-semibold">50.0% RH</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">TEMPERATURE</span>
                    <span className="text-slate-700 font-semibold">24.5 °C</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* SECTION I: THE PRISTINE PORTFOLIO */}
        <section id="properties" className="my-16 scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-slate-200/60">
            <div>
              <h2 className="text-2xl font-serif text-slate-800 tracking-wide font-bold">
                I. ทำเนียบวิหารแห่งระเบียบความสมมาตร
              </h2>
              <p className="text-xs font-mono text-amber-600 mt-1 uppercase tracking-widest">
                PRECISELY CLEAN PROPERTIES VERIFIED BY MADAME VALERIA
              </p>
            </div>

            {/* Pristine Modern Filters */}
            <div className="flex flex-wrap gap-2 mt-4 md:mt-0 font-mono text-xs">
              {(['all', 'monolith', 'sanctuary', 'penthouse'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 border rounded-full transition-all uppercase tracking-wider ${
                    activeTab === tab
                      ? 'bg-amber-500 text-slate-900 border-amber-400 font-bold'
                      : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400 hover:text-slate-800'
                  }`}
                >
                  {tab === 'all' ? '✦ ALL REALMS' : tab === 'monolith' ? '🏰 MONOLITH' : tab === 'sanctuary' ? '🌿 SANCTUARY' : '🏙️ PENTHOUSE'}
                </button>
              ))}
            </div>
          </div>

          {/* Properties Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {filteredProperties.map(prop => (
              <div 
                key={prop.id}
                onClick={() => setSelectedProperty(prop)}
                className="group relative bg-white border border-slate-200/80 hover:border-amber-400/60 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md cursor-pointer"
              >
                
                {/* 100% Hygiene Badge */}
                <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-white/90 backdrop-blur-md border border-sky-300 rounded-full text-[9px] font-mono text-sky-600 tracking-widest uppercase font-bold shadow-sm">
                  ❄️ {prop.hygieneRating}% STERILE INSURED
                </div>

                {/* Symmetrical Image Frame */}
                <div className="h-64 relative overflow-hidden bg-slate-100">
                  <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent z-10" />
                  <img 
                    src={prop.image} 
                    alt={prop.name} 
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 opacity-95"
                  />
                </div>

                {/* Property Content details */}
                <div className="p-6 space-y-4 relative">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-mono text-amber-600 uppercase tracking-widest">{prop.location}</span>
                    <button 
                      onClick={(e) => toggleFavorite(prop.id, e)}
                      className="text-amber-500 hover:scale-110 transition-transform text-xs"
                    >
                      {favorites[prop.id] ? '★ FAVORITE' : '☆ ADD TO LIST'}
                    </button>
                  </div>

                  <h3 className="text-xl font-serif text-slate-800 group-hover:text-amber-600 transition-colors font-bold">
                    {prop.name}
                  </h3>

                  <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                    {prop.description}
                  </p>

                  <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-xs font-mono">
                    <div>
                      <span className="block text-[8px] text-slate-400 uppercase">AIR FILTRATION</span>
                      <span className="text-sky-600 font-semibold">{prop.airPurity}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[8px] text-slate-400 uppercase">SYMMETRY SCALE</span>
                      <span className="text-amber-600 font-semibold">{prop.symmetryRatio}</span>
                    </div>
                  </div>

                  {/* Pristine Clickable button */}
                  <div className="pt-2">
                    <button className="w-full py-2 bg-slate-50 hover:bg-amber-500 hover:text-slate-900 border border-slate-200 text-[10px] font-mono tracking-wider uppercase transition-all rounded-lg">
                      🔬 ตรวจสอบความสะอาดและชมวิดีโอแบบสด
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* MODAL & VIDEO PORTAL (Interactive Pristine Showcase) */}
        {selectedProperty && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white border border-slate-200 w-full max-w-4xl rounded-2xl overflow-hidden relative shadow-2xl animate-fade-in">
              
              {/* Symmetrical Close Icon */}
              <button 
                onClick={() => { setSelectedProperty(null); setIsPlayingVideo(false); }}
                className="absolute top-4 right-4 z-50 w-8 h-8 bg-white border border-slate-200 text-slate-400 rounded-full flex items-center justify-center hover:bg-[#0F172A] hover:text-white transition-colors text-xs font-mono"
              >
                ✕
              </button>

              <div className="grid md:grid-cols-2">
                
                {/* Visual Frame */}
                <div className="relative bg-slate-50 min-h-[300px] flex items-center justify-center border-r border-slate-100">
                  {!isPlayingVideo ? (
                    <>
                      <img 
                        src={selectedProperty.image} 
                        alt={selectedProperty.name}
                        className="w-full h-full object-cover absolute inset-0 opacity-95" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/20 to-slate-900/10 flex flex-col justify-end p-6 z-20">
                        <button 
                          onClick={() => setIsPlayingVideo(true)}
                          className="mx-auto w-14 h-14 rounded-full bg-white hover:bg-amber-500 text-slate-800 flex items-center justify-center shadow-lg transform hover:scale-105 transition-all mb-4"
                        >
                          <svg className="w-6 h-6 fill-current text-amber-600" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </button>
                        <p className="text-center text-xs font-mono text-white uppercase tracking-widest">
                          เปิดคลิปวิดีโอจำลองสภาพภายในแบบถ่ายทอดสด
                        </p>
                      </div>
                    </>
                  ) : (
                    /* Video Showcase Player Simulation */
                    <div className="w-full h-full relative flex flex-col justify-between bg-black z-10">
                      <video 
                        src={selectedProperty.videoUrl} 
                        autoPlay 
                        loop 
                        controls 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-4 left-4 right-4 bg-white/95 border border-slate-200 p-2 rounded-lg text-[9px] font-mono flex justify-between items-center text-slate-600 shadow-sm">
                        <span className="text-emerald-600 font-bold">● LIVE STREAM: STABLE AIRFLOW</span>
                        <button 
                          onClick={() => setIsPlayingVideo(false)}
                          className="text-amber-600 hover:underline"
                        >
                          ปิดวิดีโอ
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Symmetrical Information Desk */}
                <div className="p-8 space-y-6 max-h-[580px] overflow-y-auto custom-scrollbar">
                  <div>
                    <span className="px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-200 rounded text-[9px] font-mono uppercase font-bold">
                      {selectedProperty.category}
                    </span>
                    <h2 className="text-2xl font-serif text-slate-900 mt-2 font-bold">{selectedProperty.name}</h2>
                    <p className="text-xs text-slate-400 font-mono mt-1">📍 {selectedProperty.location}</p>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed">
                    {selectedProperty.description}
                  </p>

                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-slate-800 uppercase tracking-wider font-bold">โครงสร้างปลอดเชื้อและระบบถ่ายเท (Sterilized Specifications)</h4>
                    <div className="grid grid-cols-2 gap-4 text-xs font-mono bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <div>
                        <span className="block text-[8px] text-slate-400">TOTAL DIMENSION</span>
                        <span className="text-slate-700 font-semibold">{selectedProperty.dimensions}</span>
                      </div>
                      <div>
                        <span className="block text-[8px] text-slate-400">CLEANROOM CLASS</span>
                        <span className="text-sky-600 font-semibold">ISO Class 5 Equivalent</span>
                      </div>
                      <div className="col-span-2">
                        <span className="block text-[8px] text-slate-400 mb-1">มาตรฐานการดูแลความสะอาดขั้นสูง</span>
                        <div className="flex flex-wrap gap-1">
                          {selectedProperty.features.map((f, i) => (
                            <span key={i} className="bg-white border border-slate-200 text-slate-600 text-[9px] px-2 py-0.5 rounded-full">
                              ✓ {f}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                    <div>
                      <span className="text-[9px] text-slate-400 block uppercase">VALUATION SCALE</span>
                      <span className="text-lg font-serif text-amber-600 font-bold">{selectedProperty.price}</span>
                    </div>
                    <a
                      href="#booking"
                      onClick={() => {
                        setSelectedProperty(null);
                        setBookingForm(prev => ({ ...prev, message: `จองคิวตรวจนับฝุ่นละอองที่โครงการ: ${selectedProperty.name}` }));
                      }}
                      className="px-4 py-2.5 bg-[#0F172A] text-white text-xs font-mono font-bold tracking-wider uppercase rounded-lg hover:bg-slate-800 transition-colors"
                    >
                      นัดวิเคราะห์พื้นที่
                    </a>
                  </div>

                </div>
              </div>

            </div>
          </div>
        )}

        {/* SECTION II: THE PURITY METRIC & AIR CALCULATOR */}
        <section id="hygiene" className="my-16 scroll-mt-20">
          <div className="bg-white border border-slate-200/80 rounded-2xl p-8 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-400 via-amber-200 to-sky-400" />
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              
              {/* Form Controls for calculating Purity Index */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-serif text-slate-800 font-bold">
                    II. เครื่องคำนวณมาตรฐานความบริสุทธิ์ (Sanctuary Purity Index)
                  </h3>
                  <p className="text-xs font-mono text-amber-600 tracking-wider uppercase mt-1">
                    Verify and calibrate the environment based on your cleaning tolerance.
                  </p>
                </div>

                {/* Slider 1: Air Cycles */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-slate-600">
                    <span>จำนวนรอบการหมุนเวียนอากาศ (AIR CYCLE FREQUENCY)</span>
                    <span className="text-sky-600 font-bold">{airCycles} รอบ/ชั่วโมง</span>
                  </div>
                  <input 
                    type="range" 
                    min="4" 
                    max="24" 
                    value={airCycles}
                    onChange={(e) => setAirCycles(parseInt(e.target.value))}
                    className="w-full accent-sky-500 bg-slate-100 rounded-lg h-1.5 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>4 รอบ (ระดับมาตรฐาน)</span>
                    <span>24 รอบ (ระดับคลีนรูมโรงพยาบาล)</span>
                  </div>
                </div>

                {/* Slider 2: Average Sunlight */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-slate-600">
                    <span>ชั่วโมงแสงแดดส่องถึงโดยอ้อม (INDIRECT DAILY SUNLIGHT)</span>
                    <span className="text-amber-600 font-bold">{sunlightHours} ชั่วโมง/วัน</span>
                  </div>
                  <input 
                    type="range" 
                    min="3" 
                    max="12" 
                    value={sunlightHours}
                    onChange={(e) => setSunlightHours(parseInt(e.target.value))}
                    className="w-full accent-amber-500 bg-slate-100 rounded-lg h-1.5 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>3 ชั่วโมง</span>
                    <span>12 ชั่วโมง (สว่างกระจ่างใสตลอดวัน)</span>
                  </div>
                </div>

                {/* Option 3: Dust repeller static level */}
                <div className="space-y-2">
                  <span className="block text-xs font-mono text-slate-600">ระบบฟลูออโรพลาสติกผลักไล่ฝุ่นละอองผนัง (ELECTROSTATIC DUST REPELLER)</span>
                  <div className="grid grid-cols-5 gap-1 font-mono text-xs text-center">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => setDustShieldLevel(lvl)}
                        className={`py-2 border rounded ${
                          dustShieldLevel === lvl 
                            ? 'bg-sky-500 border-sky-400 text-white font-bold' 
                            : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                        }`}
                      >
                        Lv. {lvl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Score Display Area with Symmetrical Elements */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center flex flex-col justify-between min-h-[300px]">
                <div>
                  <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">ดัชนีคะแนนความพึงพอใจด้านสุขอนามัย</span>
                  <div className="text-4xl md:text-5xl font-serif text-slate-800 font-extrabold tracking-tight mt-3">
                    {totalScore}%
                  </div>
                  <span className="text-[9px] font-mono text-emerald-600 uppercase tracking-wider block mt-2">
                    ✓ ปลอดเชื้อแบคทีเรียและฝุ่นละอองขนาดจิ๋ว (Absolute Hygiene Safe)
                  </span>
                </div>

                <div className="space-y-3 pt-6 border-t border-slate-200 text-left text-xs font-mono text-slate-600">
                  <div className="flex justify-between">
                    <span>ประสิทธิภาพการกรองสารเคมีระเหย:</span>
                    <span className="text-slate-800 font-bold">100.00% PASS</span>
                  </div>
                  <div className="flex justify-between">
                    <span>ระดับความตึงเครียดของกล้ามเนื้อสายตา:</span>
                    <span className="text-emerald-600 font-bold">MINIMAL / OPTIMAL</span>
                  </div>
                  <div className="flex justify-between">
                    <span>ความง่ายในการทำความสะอาดพื้นผิว:</span>
                    <span className="text-amber-600 font-bold">SELF-CLEANING ACTIVE</span>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-sky-400 to-amber-400 h-full transition-all duration-300"
                      style={{ width: `${Math.min(100, parseFloat(totalScore))}%` }}
                    />
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* SECTION III: THE ARCHITECT OF HYGIENE (Madame Valeria) */}
        <section id="founder" className="my-16 scroll-mt-20">
          <div className="grid md:grid-cols-2 gap-12 items-center bg-white border border-slate-200 rounded-2xl p-8 md:p-12 shadow-sm">
            
            {/* Elegant Portrait Image Representing the Cleanliness Obsessed Owner */}
            <div className="relative group overflow-hidden rounded-xl border border-slate-200">
              <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent z-10" />
              <img 
                src="https://images.unsplash.com/photo-1580894732444-8fecef2271ff?auto=format&fit=crop&w=800&q=80" 
                alt="Madame Valeria" 
                className="w-full h-[500px] object-cover filter brightness-105 saturate-90 opacity-95 transition-transform duration-700 group-hover:scale-102"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20 space-y-2 bg-white/95 p-4 rounded-xl border border-slate-200 shadow-sm text-center">
                <span className="text-amber-700 font-mono text-xs tracking-widest block font-bold">"HYGIENE IS THE ULTIMATE SENSE OF PEACE."</span>
                <span className="text-[10px] text-slate-400 block">- Madame Valeria, Chief Inspection Director</span>
              </div>
            </div>

            {/* Profile Content */}
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono text-amber-600 uppercase tracking-widest font-bold">CHIEF FOUNDER & PURITY AUDITOR</span>
                <h3 className="text-3xl md:text-4xl font-serif text-slate-800 mt-1 font-bold">Valeria Vance</h3>
              </div>

              <blockquote className="border-l-2 border-amber-500 pl-4 text-slate-500 italic text-sm md:text-base leading-relaxed">
                "เราไม่ขายอสังหาริมทรัพย์ที่มีซอกหลืบกักฝุ่น การใช้ชีวิตในพื้นที่ที่สมบูรณ์แบบ สะอาดหมดจด และมีการระบายถ่ายเทระบบอากาศที่ดี คือกุญแจสำคัญที่ทำให้จิตใจของผู้หญิงและคนในครอบครัวได้รับการชำระล้างอย่างแท้จริง ทุกตารางเซนติเมตรต้องสะอาดไร้ข้อผิดพลาด"
              </blockquote>

              <div className="space-y-4 pt-4">
                <h4 className="text-xs font-mono text-slate-800 uppercase tracking-wider font-bold">กฎเหล็ก 3 ข้อของการตรวจเช็กระดับความบริสุทธิ์</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-amber-500 font-mono text-sm font-bold">01.</span>
                    <p className="text-xs text-slate-500">
                      <strong className="text-slate-700 block">ไม่มีฝุ่นตกค้างแม้แต่ไมครอนเดียว:</strong> การเข้าเช็กพื้นผิวด้วยเลเซอร์เรืองแสงสแกนฝุ่น หากพบอนุภาคฝุ่นตกค้างจะถูกทำความสะอาดและตรวจสอบระบบกรองใหม่ทั้งหมด
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-amber-500 font-mono text-sm font-bold">02.</span>
                    <p className="text-xs text-slate-500">
                      <strong className="text-slate-700 block">การถ่ายเทแบบลมสมดุล:</strong> อาคารทุกหลังได้รับการจำลองทิศทางกระแสลมผ่านแบบทางเดียว (One-Way Laminar Airflow) ป้องกันการพัดพาฝุ่นเก่ากลับคืน
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-amber-500 font-mono text-sm font-bold">03.</span>
                    <p className="text-xs text-slate-500">
                      <strong className="text-slate-700 block">สอดรับหลักธรรมชาติบำบัด:</strong> การหันระนาบรับแดดแดดในองศาที่ฆ่าเชื้อโรคตามธรรมชาติได้ดีที่สุด โดยไม่สร้างความร้อนสะสมภายในห้อง
                    </p>
                  </div>
                </div>
              </div>

              {/* Clean Symmetrical Stats */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100 text-center font-mono">
                <div className="p-2 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="block text-xl text-slate-800 font-extrabold">0.0 ug</span>
                  <span className="text-[8px] text-slate-400">AVERAGE PM 2.5</span>
                </div>
                <div className="p-2 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="block text-xl text-slate-800 font-extrabold">100%</span>
                  <span className="text-[8px] text-slate-400">DUST DETECT FREE</span>
                </div>
                <div className="p-2 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="block text-xl text-slate-800 font-extrabold">12-Step</span>
                  <span className="text-[8px] text-slate-400">HYGIENE PROTOCOL</span>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* SECTION IV: THE BOOKING SANCTUM (Pristine application) */}
        <section id="booking" className="my-16 scroll-mt-20 max-w-2xl mx-auto text-center">
          <div className="relative bg-white border border-slate-200 rounded-2xl p-8 md:p-12 shadow-sm overflow-hidden">
            
            {/* Sparkling clean icon */}
            <div className="w-14 h-14 mx-auto rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-500 text-xl mb-6 shadow-sm">
              ✨
            </div>

            <h3 className="text-2xl font-serif text-slate-800 font-bold mb-2">IV. ขอกำหนดสัญญารักษาความสะอาดสูงสุด</h3>
            <p className="text-xs font-mono text-slate-400 mb-8 uppercase tracking-widest">
              Initiate your purified visitation covenant below
            </p>

            {!isBooked ? (
              <form onSubmit={handleBookInspection} className="space-y-4 text-left">
                
                <div>
                  <label className="block text-[10px] font-mono text-slate-500 mb-1">ขื่อผู้ยื่นจำนง (CLIENT ALABASTER NAME)</label>
                  <input 
                    type="text" 
                    required
                    placeholder="กรุณากรอกชื่อและนามสกุลสะกดถูกต้อง..." 
                    value={bookingForm.fullName}
                    onChange={(e) => setBookingForm({...bookingForm, fullName: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-amber-400 focus:bg-white focus:outline-none p-3 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-500 mb-1">เบอร์ติดต่อ หรือข้อมูลระบุตัวตน (PURE CONTACT POINT)</label>
                  <input 
                    type="text" 
                    required
                    placeholder="08X-XXX-XXXX หรือ Email" 
                    value={bookingForm.contactAura}
                    onChange={(e) => setBookingForm({...bookingForm, contactAura: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-amber-400 focus:bg-white focus:outline-none p-3 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 font-mono"
                  />
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <input 
                      type="checkbox" 
                      id="pledge"
                      required
                      checked={bookingForm.pledgeCleanliness}
                      onChange={(e) => setBookingForm({...bookingForm, pledgeCleanliness: e.target.checked})}
                      className="w-4 h-4 text-amber-500 focus:ring-amber-400 border-slate-200 rounded mt-0.5 cursor-pointer"
                    />
                    <label htmlFor="pledge" className="text-xs text-slate-500 leading-relaxed cursor-pointer select-none">
                      ข้าพเจ้ายินยอมปฏิบัติตาม <strong className="text-slate-800">กฎรักษาความสะอาดสูงสุดของวิหาร</strong> โดยยินดีถอดรองเท้า สวมชุดสะอาดป้องกันฝุ่นภายนอก และปฏิบัติตามคำแนะนำของเจ้าหน้าที่ตรวจเช็คสุขอนามัยอย่างเคร่งครัด
                    </label>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    disabled={isProcessing}
                    className="w-full py-4 bg-[#0F172A] hover:bg-[#1E293B] text-white font-semibold text-xs tracking-widest uppercase rounded-xl transition-all shadow-md shadow-slate-200"
                  >
                    {isProcessing ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-ping" />
                        กำลังตรวจสอบประวัติความเหมาะสม...
                      </span>
                    ) : (
                      '🖋️ ลงทะเบียนสัญญานัดวิเคราะห์พื้นที่ปราศจากฝุ่น'
                    )}
                  </button>
                </div>

              </form>
            ) : (
              /* Success confirmation with perfect layout and clean iconography */
              <div className="py-8 space-y-6 text-center animate-fade-in">
                <div className="w-20 h-20 mx-auto rounded-full bg-emerald-50 border border-emerald-300 text-emerald-600 flex items-center justify-center text-3xl shadow-sm">
                  ✓
                </div>
                <div>
                  <h4 className="text-2xl font-serif text-slate-800 font-bold">บันทึกสัญญาสมบูรณ์แบบ</h4>
                  <p className="text-xs text-sky-600 font-mono mt-2 uppercase tracking-widest font-bold">
                    Cleanliness verified. Madam Valeria is scheduling a sterile air welcome.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs font-mono text-slate-600 text-left max-w-md mx-auto space-y-1">
                  <div><strong>ชื่อผู้ได้รับการจัดสรรคิว:</strong> {bookingForm.fullName}</div>
                  <div><strong>ช่องทางติดต่อได้รับการกรองฝุ่น:</strong> {bookingForm.contactAura}</div>
                  <div><strong>ระดับการคัดกรอง:</strong> ผ่านการตรวจสอบขั้นสูงสุด</div>
                </div>
                <button 
                  onClick={() => { setIsBooked(false); setBookingForm({fullName: '', contactAura: '', visitDate: '', pledgeCleanliness: false}); }}
                  className="text-xs font-mono text-amber-600 hover:underline"
                >
                  ต้องการยื่นสัญญานัดเยี่ยมชมอีกพื้นที่ใช่หรือไม่?
                </button>
              </div>
            )}

          </div>
        </section>

      </main>

      {/* Symmetrical High-End Footer */}
      <footer className="border-t border-slate-200/60 bg-white py-12 px-6 relative z-10 text-center text-slate-400 text-xs font-mono space-y-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-left space-y-1">
            <span className="text-slate-800 font-serif text-sm tracking-widest font-bold">VALERIA PRISTINE REALMS</span>
            <p className="text-[10px] text-slate-400">Defining Pure luxury, air filtration, and ultimate structural symmetry.</p>
          </div>

          <div className="flex gap-6 text-[10px] tracking-wider text-amber-600">
            <span>🛡️ ISO-5 CLEANROOM CRITERIA</span>
            <span>💎 ZERO-DUST GUARANTEED</span>
          </div>

          <div className="text-right text-[10px]">
            <span>© 2026 VALERIA ESTATION. ALL RIGHTS PRESERVED SYMMETRICALLY.</span>
          </div>

        </div>
      </footer>

    </div>
  );
}