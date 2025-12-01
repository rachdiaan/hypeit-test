import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, Calendar, Wand2, BarChart3, Palette, X, ChevronRight, Upload, Check, Zap, 
  TrendingUp, Users, Target, Settings, HelpCircle, LogOut, Sparkles, Mic, Volume2, Search, 
  BookOpen, LifeBuoy, Coffee, Megaphone, Star, MessageCircle, Filter, GraduationCap, Clock, 
  Menu, Bell, GitBranch, Code, Network, Layout, Smartphone, Globe, Cloud, Server, Lock, Cpu, 
  Database, CreditCard, CheckCircle2, Calculator, ShoppingCart, Award, ArrowRight, Video,
  PlayCircle, FileText, DollarSign, Instagram, Youtube, Share2, Image as ImageIcon, Film,
  Smile, AlertCircle, MapPin, ShieldCheck
} from 'lucide-react';

// ==========================================
// 1. DATA & MOCK CONSTANTS (LENGKAP & TERSTRUKTUR)
// ==========================================

const TOUR_STEPS = {
  planner: [
    { targetId: "inp-business-name", title: "1. Profil Bisnis", desc: "Isi nama bisnis dan industri agar AI memahami konteks brand Anda.", position: "bottom" },
    { targetId: "inp-idea", title: "2. Target Kampanye", desc: "Jelaskan tujuan promosi bulan ini (misal: Promo Gajian).", position: "top" },
    { targetId: "btn-generate-plan", title: "3. Eksekusi AI", desc: "Satu klik untuk membuat strategi konten 15 hari lengkap.", position: "top" }
  ],
  generator: [
    { targetId: "gen-tabs", title: "1. Mode Kreator", desc: "Pilih jenis konten: Visual, Video, atau Avatar AI.", position: "bottom" },
    { targetId: "gen-upload-area", title: "2. Referensi", desc: "Unggah foto produk polos Anda di sini.", position: "right" },
    { targetId: "gen-prompt-area", title: "3. Prompt Magic", desc: "Tuliskan suasana visual yang diinginkan.", position: "top" }
  ],
  kol: [
    { targetId: "kol-filter", title: "1. Filter Cerdas", desc: "Saring influencer berdasarkan kategori dan budget.", position: "bottom" },
    { targetId: "kol-list", title: "2. Database Mitra", desc: "Pilih dari ratusan profil terverifikasi.", position: "top" }
  ],
  subscription: [
    { targetId: "sub-plans", title: "1. Paket Hemat", desc: "Pilih paket bulanan standar.", position: "bottom" },
    { targetId: "sub-calculator", title: "2. Custom Plan", desc: "Racik sendiri fitur yang dibutuhkan untuk hemat biaya.", position: "top" }
  ]
};

const MOCK_CALENDAR = Array.from({ length: 15 }).map((_, i) => ({
  day: i + 1,
  title: [
    "Welcome Post", "Product Showcase", "Behind the Scenes", "Customer Testimonial", 
    "Educational Content", "Friday Motivation", "Weekend Special", "UGC Spotlight",
    "Product Tutorial", "Team Introduction", "Flash Sale", "Industry News",
    "Meme/Humor", "Problem/Solution", "Weekly Recap"
  ][i],
  category: ["Branding", "Product", "Authenticity", "Social Proof", "Value"][i % 5],
  desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Caption otomatis digenerate oleh AI..."
}));

const TRENDS_DATA = [
  { tag: "#SustainableFashion", growth: "+128%", vol: "1.2M", sentiment: "positive" },
  { tag: "#WellnessWednesday", growth: "+95%", vol: "850K", sentiment: "neutral" },
  { tag: "#ProductivityHacks", growth: "+82%", vol: "3.4M", sentiment: "positive" },
  { tag: "#RemoteWork", growth: "+67%", vol: "500K", sentiment: "positive" }
];

const MOCK_KOLS = [
  { id: 1, name: "Sasa Kuliner", handle: "@sasaeats", category: "F&B", followers: "45K", er: "5.2%", price: 350000, tags: ["Micro", "Halal"], verified: true },
  { id: 2, name: "OOTD Budi", handle: "@budistyle", category: "Fashion", followers: "120K", er: "3.8%", price: 1200000, tags: ["Macro", "Style"], verified: true },
  { id: 3, name: "Gadget Rina", handle: "@rinatech", category: "Technology", followers: "25K", er: "8.5%", price: 500000, tags: ["Nano", "Review"], verified: false },
  { id: 4, name: "Mama Dapur", handle: "@mamacooks", category: "F&B", followers: "80K", er: "4.1%", price: 750000, tags: ["Micro", "Resep"], verified: true },
  { id: 5, name: "Fit with Andi", handle: "@andifit", category: "Health", followers: "200K", er: "2.9%", price: 2500000, tags: ["Macro", "Gym"], verified: true },
  { id: 6, name: "Travel Santuy", handle: "@santuytrip", category: "Travel", followers: "60K", er: "6.0%", price: 900000, tags: ["Micro", "Trip"], verified: false },
];

const MOCK_CLASSES = [
  { id: 1, title: "Jago Jualan di TikTok Shop", mentor: "Coach Rian", date: "Sabtu, 25 Nov", time: "19:00 WIB", level: "Pemula", price: "Gratis" },
  { id: 2, title: "Fotografi Produk Modal HP", mentor: "Siska Visuals", date: "Minggu, 26 Nov", time: "10:00 WIB", level: "Pemula", price: "Rp 50.000" },
  { id: 3, title: "Strategi Ads Anti Boncos", mentor: "Master Adhi", date: "Selasa, 28 Nov", time: "19:30 WIB", level: "Lanjutan", price: "Rp 150.000" },
  { id: 4, title: "Copywriting Hipnotis", mentor: "Mba Nulis", date: "Kamis, 30 Nov", time: "20:00 WIB", level: "Menengah", price: "Gratis" },
];

const PLANS = [
  { name: "Gratis", price: "Rp 0", period: "", features: ["1 gambar branding/hari", "3 gambar/bulan", "10 konten teks/bulan", "Gratis 1 moodboard", "Konsultasi Ava"], highlight: false, color: "border-white/10" },
  { name: "Starter", price: "Rp 150.000", period: "/bln", features: ["15 gambar branding/bln", "25 konten teks/bln", "Logo Gratis", "Psikologi Warna", "15 halaman brand kit", "Konsultasi Ava"], highlight: true, tag: "Paling Populer", color: "border-purple-500" },
  { name: "Pro", price: "Rp 250.000", period: "/bln", features: ["25 gambar branding/bln", "40 konten teks/bln", "Logo & Warna Gratis", "Paket Strategi Viral", "Analitik Medsos", "Konsultasi Ava"], highlight: false, color: "border-white/10" },
  { name: "Specialist", price: "Rp 1.250.000", period: "/bln", features: ["Semua Manfaat Pro", "Posting Otomatis AI", "Analitik Pemenang AI", "Rekomendasi Influencer", "Kontak & Brief AI", "Audit Medsos AI"], highlight: false, tag: "Vibe Marketing", color: "border-yellow-500" }
];

const ALACARTE_FEATURES = [
  { id: 'branding', name: 'Brand Identity Kit', price: 50000, desc: 'Logo, Font, & Warna' },
  { id: 'content', name: 'AI Content Generator', price: 75000, desc: '50 Gambar & Caption/bln' },
  { id: 'planner', name: 'Smart Content Planner', price: 30000, desc: 'Kalender Otomatis' },
  { id: 'kol', name: 'KOL Database Access', price: 100000, desc: 'Cari & Kontak Influencer' },
  { id: 'analytics', name: 'Advanced Analytics', price: 60000, desc: 'Laporan Detail & Tren' },
  { id: 'viral', name: 'Virality Predictor', price: 150000, desc: 'AI Prediksi Viralitas' }
];

// ==========================================
// 2. HELPER COMPONENTS (ATOMS)
// ==========================================

const ToastContainer = ({ notifications }) => (
  <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
    {notifications.map((note) => (
      <div key={note.id} className="bg-slate-900/90 backdrop-blur border border-purple-500/30 text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-3 animate-in slide-in-from-right pointer-events-auto">
        {note.type === 'success' ? <Check size={18} className="text-green-400" /> : <AlertCircle size={18} className="text-yellow-400" />}
        <span className="text-sm font-medium">{note.message}</span>
      </div>
    ))}
  </div>
);

const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
      active 
        ? 'bg-gradient-to-r from-purple-600/20 to-blue-600/10 text-white border-l-4 border-purple-500' 
        : 'text-slate-400 hover:bg-white/5 hover:text-white'
    }`}
  >
    <Icon size={20} className={`transition-colors ${active ? 'text-purple-400' : 'group-hover:text-purple-400'}`} />
    <span className="text-sm font-medium">{label}</span>
    {active && <ChevronRight size={16} className="ml-auto text-purple-500 opacity-50" />}
  </button>
);

// ==========================================
// 3. INTERACTIVE & OVERLAY COMPONENTS
// ==========================================

const InteractiveTour = ({ steps, isActive, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [position, setPosition] = useState(null);

  useEffect(() => {
    if (!isActive || !steps || steps.length === 0) {
        if(!isActive) setCurrentStep(0); // Reset if closed
        return;
    }
    
    const updatePosition = () => {
        const stepData = steps[currentStep];
        if (!stepData) return;
        const target = document.getElementById(stepData.targetId);
        if (target) {
            const rect = target.getBoundingClientRect();
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            let top, left;
            const isMobile = window.innerWidth < 768;
            if (isMobile) { top = rect.bottom + 10; left = 10; } 
            else {
                if (stepData.position === 'right') { top = rect.top; left = rect.right + 15; } 
                else if (stepData.position === 'top') { top = rect.top - 160; left = rect.left; } 
                else if (stepData.position === 'left') { top = rect.top; left = rect.left - 320; }
                else { top = rect.bottom + 15; left = rect.left; }
            }
            if (!isNaN(top) && !isNaN(left)) setPosition({ top, left, width: rect.width, height: rect.height, targetTop: rect.top, targetLeft: rect.left });
        }
    };
    
    const timer = setTimeout(updatePosition, 500);
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition);
    return () => { window.removeEventListener('resize', updatePosition); window.removeEventListener('scroll', updatePosition); clearTimeout(timer); };
  }, [currentStep, isActive, steps]);

  if (!isActive || !position || !steps || !steps[currentStep]) return null;
  const stepData = steps[currentStep];

  return (
    <div className="fixed inset-0 z-[70] pointer-events-none">
        <div className="absolute inset-0 bg-black/60 transition-all duration-500" style={{clipPath: `polygon(0% 0%, 0% 100%, ${position.targetLeft}px 100%, ${position.targetLeft}px ${position.targetTop}px, ${position.targetLeft + position.width}px ${position.targetTop}px, ${position.targetLeft + position.width}px ${position.targetTop + position.height}px, ${position.targetLeft}px ${position.targetTop + position.height}px, ${position.targetLeft}px 100%, 100% 100%, 100% 0%)`}}></div>
        <div className="absolute border-2 border-purple-500 rounded-lg shadow-[0_0_30px_rgba(168,85,247,0.6)] animate-pulse" style={{ top: position.targetTop - 4, left: position.targetLeft - 4, width: position.width + 8, height: position.height + 8 }}></div>
        <div className="absolute pointer-events-auto bg-slate-900 border border-purple-500/50 p-5 rounded-xl shadow-2xl w-[calc(100%-20px)] md:w-80 transition-all duration-300" style={{ top: position.top, left: position.left }}>
            <div className="flex items-start gap-3 mb-2"><HelpCircle className="text-purple-400 shrink-0" size={20} /><h4 className="font-bold text-white text-md">{stepData.title}</h4></div>
            <p className="text-slate-300 text-sm mb-4 leading-relaxed">{stepData.desc}</p>
            <div className="flex justify-between items-center"><span className="text-xs text-slate-500">{currentStep + 1} / {steps.length}</span><div className="flex gap-2">{currentStep > 0 && (<button onClick={() => setCurrentStep(c => c - 1)} className="text-xs text-slate-400 hover:text-white px-3 py-1.5">Back</button>)}<button onClick={() => { if (currentStep < steps.length - 1) { setCurrentStep(c => c + 1); } else { onComplete(); } }} className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors shadow-lg">{currentStep === steps.length - 1 ? "Selesai" : "Lanjut"}</button></div></div>
        </div>
    </div>
  );
};

const AIVoiceAssistant = ({ onAutoFill, addNotification }) => {
  const [isListening, setIsListening] = useState(false);
  const [minimized, setMinimized] = useState(true); 
  useEffect(() => { setTimeout(() => { if (window.innerWidth > 768) setMinimized(false); }, 2000); }, []);
  const handleMicClick = () => { setIsListening(true); setTimeout(() => { setIsListening(false); if(onAutoFill) onAutoFill(); if(addNotification) addNotification('success', 'Data diisi otomatis!'); }, 1500); };

  if (minimized) return (<button onClick={() => setMinimized(false)} className="fixed bottom-24 right-4 md:right-8 w-14 h-14 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full shadow-lg shadow-purple-500/50 flex items-center justify-center animate-bounce hover:scale-110 transition-transform z-40"><Sparkles className="text-white" size={24} /></button>);

  return (
    <div className="fixed bottom-24 right-4 md:right-8 z-40 w-[calc(100%-2rem)] md:w-80 max-w-sm animate-in slide-in-from-bottom-10 duration-500">
      <div className="bg-[#1a1b26] border border-purple-500/30 rounded-2xl shadow-2xl shadow-purple-900/50 overflow-hidden">
        <div className="h-16 bg-gradient-to-b from-purple-900/50 to-[#1a1b26] relative flex items-center justify-between px-4"><div className="flex items-center gap-2"><div className="w-8 h-8 bg-gradient-to-tr from-purple-400 to-pink-400 rounded-full flex items-center justify-center shadow-inner"><Volume2 size={14} className="text-white" /></div><span className="text-white font-bold text-sm">Ava Assistant</span></div><button onClick={() => setMinimized(true)} className="text-slate-400 hover:text-white"><X size={16}/></button></div>
        <div className="p-4 pt-0"><p className="text-slate-300 text-xs mb-4 bg-white/5 p-3 rounded-lg leading-relaxed">{isListening ? "Mendengarkan..." : "Halo! Saya bisa bantu isi formulir. Klik mic untuk bicara."}</p><button onClick={handleMicClick} className={`w-full py-2.5 rounded-lg flex items-center justify-center gap-2 text-xs font-bold transition-all ${isListening ? 'bg-red-500/20 text-red-400 border border-red-500/50 animate-pulse' : 'bg-purple-600 hover:bg-purple-500 text-white'}`}><Mic size={14} /> {isListening ? "Mendengarkan..." : "Bicara Sekarang"}</button></div>
      </div>
    </div>
  );
};

const DocumentationModal = ({ isOpen, onClose, initialTab = 'user-guide' }) => {
  const [activeTab, setActiveTab] = useState(initialTab);
  useEffect(() => { if (isOpen) setActiveTab(initialTab); }, [initialTab, isOpen]);
  if (!isOpen) return null;

  const tabs = [
    { id: 'user-guide', label: 'Panduan UMKM', icon: LifeBuoy, type: 'guide' },
    { id: 'mentoring', label: 'Kelas Mentoring', icon: GraduationCap, type: 'guide' },
    { id: 'flowchart', label: 'Flowchart', icon: GitBranch, type: 'tech' },
    { id: 'uml', label: 'UML Diagram', icon: Code, type: 'tech' },
    { id: 'network', label: 'Network', icon: Network, type: 'tech' },
    { id: 'mockup', label: 'UI Mockup', icon: Layout, type: 'tech' },
  ];

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 backdrop-blur-md p-2 md:p-4 animate-in zoom-in-95 duration-300">
      <div className="bg-[#14151f] border border-white/10 rounded-2xl w-full max-w-6xl h-[90vh] md:h-[85vh] flex flex-col shadow-2xl relative overflow-hidden">
        <div className="p-4 border-b border-white/10 flex justify-between items-center bg-[#0f1016]"><div className="flex items-center gap-3"><div className={`p-2 rounded-lg ${tabs.find(t => t.id === activeTab)?.type === 'guide' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'}`}>{tabs.find(t => t.id === activeTab)?.type === 'guide' ? <LifeBuoy size={20} /> : <BookOpen size={20} />}</div><div><h2 className="text-lg font-bold text-white">{tabs.find(t => t.id === activeTab)?.label}</h2><p className="text-slate-400 text-xs hidden md:block">HYPEIT Knowledge Base</p></div></div><button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-colors"><X size={24} /></button></div>
        <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
          <div className="w-full md:w-64 bg-[#0f1016] border-b md:border-r border-white/10 p-2 md:p-4 flex md:flex-col gap-2 overflow-x-auto md:overflow-x-visible no-scrollbar shrink-0">{tabs.map(tab => (<button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex-shrink-0 md:w-full flex items-center gap-2 px-3 py-2.5 rounded-lg transition-all text-xs md:text-sm font-medium whitespace-nowrap ${activeTab === tab.id ? (tab.type === 'guide' ? 'bg-green-600 text-white' : 'bg-blue-600 text-white') : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}><tab.icon size={16} /><span>{tab.label}</span></button>))}</div>
          <div className="flex-1 bg-[#1a1b26] p-4 md:p-8 overflow-y-auto custom-scrollbar relative">
            
            {activeTab === 'mentoring' && (
                <div className="max-w-4xl mx-auto animate-in fade-in">
                    <div className="text-center mb-8"><h3 className="text-2xl font-bold text-white mb-2">Akademi Digital UMKM</h3><p className="text-slate-400 text-sm">Belajar langsung dari praktisi.</p></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{MOCK_CLASSES.map((cls) => (<div key={cls.id} className="bg-slate-800/50 border border-white/10 rounded-xl p-4 flex gap-4 hover:border-purple-500/50 transition-colors group"><div className="w-16 h-16 bg-purple-900/50 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform"><GraduationCap className="text-purple-400" size={28} /></div><div className="flex-1"><div className="flex justify-between items-start"><h4 className="font-bold text-white text-sm line-clamp-1">{cls.title}</h4><span className="text-[10px] bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded">{cls.price}</span></div><p className="text-xs text-slate-400 mt-1 mb-3">Mentor: {cls.mentor}</p><div className="flex justify-between items-center border-t border-white/5 pt-2"><span className="text-[10px] text-slate-500 flex items-center gap-1"><Calendar size={10}/> {cls.date}</span><button className="text-[10px] font-bold text-purple-400 hover:text-purple-300">Daftar</button></div></div></div>))}</div>
                </div>
            )}
            {activeTab === 'user-guide' && (
               <div className="max-w-4xl mx-auto animate-in fade-in space-y-6">
                  <div className="bg-gradient-to-r from-green-900/40 to-slate-900 border border-green-500/30 rounded-xl p-6 flex items-center gap-6"><div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shrink-0 shadow-lg"><Coffee size={24} className="text-white" /></div><div><h3 className="text-xl font-bold text-white">Halo, Pahlawan UMKM! 👋</h3><p className="text-slate-300 text-sm mt-1">Panduan ringkas ini dibuat khusus untuk membantu Anda.</p></div></div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{[{title: "Jadwal Posting", icon: Calendar, desc: "Buat kalender konten 15 hari otomatis."}, {title: "Foto Produk AI", icon: Wand2, desc: "Ubah foto HP jadi studio profesional."}, {title: "Cek Tren", icon: TrendingUp, desc: "Lihat topik viral saat ini."}, {title: "Cari KOL", icon: Megaphone, desc: "Temukan influencer sesuai budget."}].map((item, i) => (<div key={i} className="bg-slate-800/50 border border-white/5 rounded-xl p-4 flex gap-4"><div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center shrink-0"><item.icon size={20} className="text-slate-300"/></div><div><h4 className="font-bold text-white text-sm">{item.title}</h4><p className="text-xs text-slate-400">{item.desc}</p></div></div>))}</div>
               </div>
            )}
            {activeTab === 'flowchart' && (
                <div className="flex items-center justify-center min-h-full animate-in zoom-in-95">
                    <div className="flex flex-col items-center gap-6 relative">
                        <div className="px-6 py-3 rounded-full bg-green-600 text-white font-bold shadow-lg z-10">Start: Login</div>
                        <div className="w-0.5 h-8 bg-slate-600"></div>
                        <div className="w-48 p-3 bg-slate-800 border border-blue-500 rounded text-center text-xs text-white z-10 shadow-lg">Input Data Bisnis</div>
                        <div className="w-0.5 h-8 bg-slate-600"></div>
                        <div className="w-32 h-32 border-2 border-purple-500 rotate-45 flex items-center justify-center bg-slate-900 z-10"><div className="-rotate-45 text-center text-purple-400 font-bold text-xs">Pilih Fitur?</div></div>
                        <div className="flex gap-8 mt-4"><div className="w-40 p-3 bg-slate-800 border border-slate-600 rounded text-center text-xs text-slate-300">Generate Plan</div><div className="w-40 p-3 bg-slate-800 border border-slate-600 rounded text-center text-xs text-slate-300">Generate Image</div></div>
                        <div className="w-0.5 h-8 bg-slate-600"></div>
                        <div className="px-6 py-3 rounded-full bg-red-600 text-white font-bold shadow-lg z-10">End: Publish</div>
                    </div>
                </div>
            )}
            {activeTab === 'uml' && (
                <div className="h-full overflow-y-auto animate-in fade-in p-4">
                    <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-8 flex flex-col md:flex-row items-center justify-center gap-12 mb-8"><div className="flex flex-col items-center gap-2"><Users size={40} className="text-white"/><span className="text-white font-bold text-sm">User</span></div><div className="border-2 border-slate-600 rounded-xl p-6 w-full max-w-sm relative"><span className="absolute -top-3 left-4 bg-slate-900 px-2 text-slate-400 text-xs">HypeIt System</span><div className="space-y-2 text-center">{["Manage Identity", "Generate Content", "Collaborate KOL", "View Analytics"].map(uc => (<div key={uc} className="bg-blue-900/30 border border-blue-500/30 rounded-full py-1.5 text-xs text-blue-200">{uc}</div>))}</div></div></div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-mono">{[{name:"User", attr:"+ email, role", mtd:"+ login()"}, {name:"ContentPlan", attr:"+ date, items", mtd:"+ generate()"}, {name:"KOL", attr:"+ niche, price", mtd:"+ contact()"}].map(c => (<div key={c.name} className="bg-slate-800 border border-slate-600 rounded overflow-hidden"><div className="bg-slate-700 p-2 text-center font-bold text-white">{c.name}</div><div className="p-2 border-b border-slate-700 text-slate-300">{c.attr}</div><div className="p-2 text-slate-400">{c.mtd}</div></div>))}</div>
                </div>
            )}
            {activeTab === 'network' && (
                <div className="flex flex-col items-center justify-center min-h-full gap-8 animate-in zoom-in-95">
                    <div className="flex gap-12 items-center">
                        <div className="text-center"><Smartphone size={32} className="text-blue-400 mx-auto mb-2"/><span className="text-xs text-slate-400">Client App</span></div>
                        <div className="h-0.5 w-24 bg-slate-600 relative"><div className="absolute -top-3 left-8 text-[10px] text-slate-500">HTTPS</div></div>
                        <div className="p-6 border-2 border-dashed border-slate-600 rounded-xl text-center bg-slate-800/30"><Cloud size={32} className="text-slate-400 mx-auto mb-2"/><span className="text-xs text-white font-bold">Cloud Gateway</span><div className="flex gap-4 mt-4"><div className="bg-purple-900/50 border border-purple-500 rounded p-2"><Server size={16} className="text-purple-400 mx-auto"/><span className="text-[10px] text-white">API</span></div><div className="bg-green-900/50 border border-green-500 rounded p-2"><Cpu size={16} className="text-green-400 mx-auto"/><span className="text-[10px] text-white">AI Core</span></div></div></div>
                        <div className="h-0.5 w-24 bg-slate-600"></div>
                        <div className="text-center"><Database size={32} className="text-yellow-400 mx-auto mb-2"/><span className="text-xs text-slate-400">Database</span></div>
                    </div>
                </div>
            )}
            {activeTab === 'mockup' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in p-4">
                    <div className="border border-slate-700 rounded-3xl p-2 bg-slate-900 shadow-xl mx-auto w-64"><div className="bg-black rounded-[1.2rem] overflow-hidden aspect-[9/19] relative border border-slate-800 p-4 pt-8 flex flex-col"><div className="w-1/3 h-4 bg-slate-800 rounded absolute top-2 left-1/2 -translate-x-1/2"></div><div className="flex justify-between mb-4"><div className="w-6 h-6 bg-purple-600 rounded"></div><div className="w-6 h-6 bg-slate-700 rounded-full"></div></div><div className="w-full h-24 bg-slate-800 rounded-xl mb-4"></div><div className="space-y-2 flex-1">{[1,2,3].map(i=><div key={i} className="w-full h-12 bg-slate-800/50 rounded-lg"></div>)}</div></div></div>
                    <div className="border border-slate-700 rounded-xl p-2 bg-slate-900 shadow-xl flex flex-col"><div className="flex gap-1.5 mb-2 px-2"><div className="w-2.5 h-2.5 bg-red-500 rounded-full"></div><div className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></div></div><div className="bg-[#0f1016] rounded flex-1 flex overflow-hidden"><div className="w-12 bg-slate-900 border-r border-slate-800 flex flex-col items-center py-4 gap-3"><div className="w-6 h-6 bg-purple-600 rounded"></div><div className="w-4 h-4 bg-slate-700 rounded mt-auto"></div></div><div className="flex-1 p-4 grid grid-cols-2 gap-4"><div className="col-span-2 h-8 bg-slate-800 rounded w-1/3"></div><div className="h-32 bg-slate-800/50 rounded-xl border border-slate-700"></div><div className="h-32 bg-slate-800/50 rounded-xl border border-slate-700"></div></div></div></div>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 4. PAGE VIEWS (FULLY FUNCTIONAL)
// ==========================================

const ViewPlanner = ({ onAutoFill, addNotification }) => {
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [form, setForm] = useState({name:'', industry:'', market:'', idea:''});
  const handleFill = () => { setForm({name: "Kopi Senja", industry: "F&B", market: "Gen Z", idea: "Promo Akhir Bulan"}); };
  const handleGen = () => { setLoading(true); setTimeout(() => { setLoading(false); setGenerated(true); addNotification('success', 'Plan Generated!'); }, 1500); };

  return (
    <div className="space-y-8 pb-24 animate-in fade-in duration-500">
      <AIVoiceAssistant onAutoFill={handleFill} addNotification={addNotification} />
      <div className="bg-slate-800/50 border border-white/10 p-6 rounded-2xl">
        <h3 className="font-bold text-white mb-6 flex gap-2"><Zap size={20} className="text-yellow-400"/> Informasi Bisnis</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="space-y-2"><label className="text-xs font-bold text-slate-400 uppercase">Business Name</label><input id="inp-business-name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} placeholder="e.g. Kopi Senja" className="w-full bg-slate-900 border border-slate-700 text-white px-4 py-3 rounded-lg text-sm"/></div>
            <div className="space-y-2"><label className="text-xs font-bold text-slate-400 uppercase">Industry</label><input value={form.industry} onChange={e=>setForm({...form, industry:e.target.value})} placeholder="e.g. F&B" className="w-full bg-slate-900 border border-slate-700 text-white px-4 py-3 rounded-lg text-sm"/></div>
            <div className="space-y-2"><label className="text-xs font-bold text-slate-400 uppercase">Target Market</label><input value={form.market} onChange={e=>setForm({...form, market:e.target.value})} placeholder="e.g. Gen Z" className="w-full bg-slate-900 border border-slate-700 text-white px-4 py-3 rounded-lg text-sm"/></div>
        </div>
        <div className="space-y-2 mb-6"><label className="text-xs font-bold text-slate-400 uppercase">Campaign Idea</label><textarea id="inp-idea" value={form.idea} onChange={e=>setForm({...form, idea:e.target.value})} placeholder="Deskripsikan kampanye..." className="w-full bg-slate-900 border border-slate-700 text-white px-4 py-3 rounded-lg text-sm h-24 resize-none"/></div>
        <button id="btn-generate-plan" onClick={handleGen} disabled={loading} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg font-bold w-full md:w-auto transition-all shadow-lg hover:shadow-purple-500/25 flex items-center justify-center gap-2">{loading ? "Memproses..." : <><Sparkles size={18}/> Generate 15-Day Plan</>}</button>
      </div>
      {(generated || loading) && (<div className="space-y-4"><h3 className="text-xl font-bold text-white">15-Day Content Calendar</h3><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">{MOCK_CALENDAR.map((c, i) => (<div key={i} className={`bg-slate-800/30 border border-white/5 p-4 rounded-xl ${loading?'animate-pulse':''}`}>{!loading && (<><div className="flex justify-between items-start mb-2"><span className="text-xs text-slate-500 font-bold">Day {c.day}</span><span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded">{c.category}</span></div><h4 className="text-sm font-bold text-white mb-2">{c.title}</h4><p className="text-xs text-slate-400 line-clamp-3">{c.desc}</p></>)}</div>))}</div></div>)}
    </div>
  );
};

const ViewGenerator = ({ addNotification }) => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-24 animate-in fade-in duration-500">
        <div className="lg:col-span-4 space-y-6">
            <div className="bg-slate-800/50 border border-white/10 p-6 rounded-2xl h-full flex flex-col">
                <div className="mb-6"><h3 className="text-lg font-bold text-white mb-1">AI Studio</h3><p className="text-slate-400 text-sm">Create stunning visuals.</p></div>
                <div id="gen-tabs" className="flex gap-2 mb-6 p-1 bg-slate-900 rounded-lg"><button className="flex-1 py-1.5 bg-slate-700 rounded text-xs text-white font-bold">Visual</button><button className="flex-1 py-1.5 text-xs text-slate-400 hover:text-white">Video</button><button className="flex-1 py-1.5 text-xs text-slate-400 hover:text-white">Creator</button></div>
                <div className="space-y-4 flex-1">
                    <div id="gen-upload-area" className="border-2 border-dashed border-slate-600 rounded-xl p-8 text-center cursor-pointer hover:bg-slate-800 transition-colors"><Upload className="mx-auto text-slate-400 mb-2"/><p className="text-xs text-slate-400">Upload Product</p></div>
                    <div id="gen-prompt-area" className="space-y-2"><label className="text-xs font-bold text-slate-400 uppercase">Prompt</label><textarea placeholder="Describe what you want..." className="w-full bg-slate-900 border border-slate-700 text-white p-3 rounded-lg h-32 text-sm resize-none"></textarea></div>
                </div>
                <button onClick={()=>addNotification('success', 'Generating...')} id="gen-btn-action" className="mt-6 w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-bold shadow-lg flex items-center justify-center gap-2"><Sparkles size={18}/> Generate</button>
            </div>
        </div>
        <div id="gen-result-area" className="lg:col-span-8 bg-black/40 border border-white/10 rounded-2xl flex items-center justify-center min-h-[400px]"><div className="text-center"><Palette className="mx-auto text-slate-600 mb-4" size={48}/><h3 className="text-xl font-bold text-slate-300">Result Gallery</h3><p className="text-slate-500">Hasil visual akan muncul di sini.</p></div></div>
    </div>
);

const ViewBrand = () => {
    const [step, setStep] = useState(1);
    return (
    <div className="max-w-3xl mx-auto pb-24 pt-6 animate-in fade-in duration-500">
        <div className="text-center mb-8"><h2 className="text-3xl font-bold text-white mb-2">Brand Identity Wizard</h2><p className="text-slate-400">Langkah {step} dari 5</p><div id="brand-stepper" className="flex justify-center gap-2 mt-4">{[1,2,3,4,5].map(i=><div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i<=step?'w-8 bg-purple-500':'w-2 bg-slate-700'}`}></div>)}</div></div>
        <div id="brand-form-area" className="bg-slate-800/50 border border-white/10 p-8 rounded-2xl">
            {step===1 && (<div className="space-y-6"><div className="space-y-2"><label className="text-sm font-bold text-slate-300">Nama Bisnis</label><input className="w-full bg-slate-900 border border-slate-700 text-white p-3 rounded-lg" placeholder="Contoh: Kopi Senja"/></div><div className="space-y-2"><label className="text-sm font-bold text-slate-300">Tagline</label><input className="w-full bg-slate-900 border border-slate-700 text-white p-3 rounded-lg" placeholder="Contoh: Kopi Nikmat Tiada Tara"/></div></div>)}
            {step===2 && (<div className="space-y-6"><p className="text-slate-300 font-bold">Pilih Gaya Font</p><div className="grid grid-cols-1 md:grid-cols-2 gap-4">{['Inter (Modern)', 'Serif (Classic)', 'Display (Bold)', 'Handwriting (Casual)'].map((f,i)=><button key={i} className="p-4 border border-slate-700 hover:border-purple-500 rounded-lg text-left group"><span className="text-white font-bold block group-hover:text-purple-400">{f.split(' ')[0]}</span><span className="text-xs text-slate-500">The quick brown fox...</span></button>)}</div></div>)}
            {step===3 && (<div className="space-y-6"><p className="text-slate-300 font-bold">Pilih Palet Warna</p><div className="grid grid-cols-6 md:grid-cols-8 gap-3">{Array.from({length:24}).map((_,i)=><div key={i} className="aspect-square rounded-lg cursor-pointer hover:scale-110 transition-transform border border-transparent hover:border-white" style={{backgroundColor:`hsl(${i*15}, 70%, 60%)`}}></div>)}</div></div>)}
            {step>=4 && (<div className="text-center py-10"><div className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-4"><Check size={40}/></div><h3 className="text-xl font-bold text-white">Identitas Siap!</h3></div>)}
            <div id="brand-nav-area" className="flex justify-between mt-8 pt-6 border-t border-white/5"><button onClick={()=>setStep(s=>Math.max(1,s-1))} disabled={step===1} className="text-slate-400 hover:text-white disabled:opacity-50">Kembali</button><button onClick={()=>setStep(s=>Math.min(5,s+1))} className="bg-purple-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-purple-500">{step>=4?"Selesai":"Lanjut"}</button></div>
        </div>
    </div>
    );
};

const ViewAnalytics = () => (
    <div className="space-y-6 pb-24 animate-in fade-in duration-500">
        <div id="analytics-overview" className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"><div><h2 className="text-2xl font-bold text-white">Analytics Overview</h2><p className="text-slate-400 text-sm">Pantau performa lintas platform.</p></div><div className="flex gap-2 bg-slate-900 p-1 rounded-lg"><button className="bg-slate-700 text-white px-4 py-2 rounded-md text-xs font-bold flex gap-2"><Instagram size={14}/> Instagram</button><button className="text-slate-400 hover:text-white px-4 py-2 rounded-md text-xs font-bold flex gap-2"><Video size={14}/> TikTok</button><button className="text-slate-400 hover:text-white px-4 py-2 rounded-md text-xs font-bold flex gap-2"><Youtube size={14}/> Youtube</button></div></div>
        <div id="analytics-stats" className="grid grid-cols-1 md:grid-cols-3 gap-6">{[{label:"Total Followers", val:"12.5K", inc:"+12%", icon:Users, color:"text-purple-400"}, {label:"Engagement Rate", val:"5.8%", inc:"+2.1%", icon:Target, color:"text-pink-400"}, {label:"Content Reach", val:"450K", inc:"+18%", icon:Share2, color:"text-blue-400"}].map((s,i)=>(<div key={i} className="bg-slate-800/50 border border-white/10 p-6 rounded-xl"><div className="flex justify-between mb-4"><span className="text-slate-400 text-sm">{s.label}</span><s.icon size={18} className={s.color}/></div><h3 className="text-3xl font-bold text-white mb-1">{s.val}</h3><span className="text-green-400 text-xs font-bold flex items-center gap-1"><TrendingUp size={12}/> {s.inc} vs last month</span></div>))}</div>
        <div id="analytics-chart" className="bg-slate-800/30 border border-white/10 h-80 rounded-xl flex flex-col p-6 relative overflow-hidden"><h3 className="text-white font-bold mb-4">Growth Trend</h3><div className="flex-1 flex items-end justify-between gap-2 px-4">{[30, 45, 35, 60, 55, 70, 65, 80, 75, 90, 85, 100].map((h, i) => (<div key={i} className="w-full bg-purple-600/30 hover:bg-purple-500 rounded-t-sm transition-all" style={{height: `${h}%`}}></div>))}</div></div>
    </div>
);

const ViewStrategy = () => {
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-500">
       <div className="flex justify-between items-center mb-4"><div><h2 className="text-2xl font-bold text-white">Virality Command</h2><p className="text-slate-400 text-sm">Analisis prediktif konten.</p></div><span className="px-3 py-1 bg-green-500/10 text-green-400 text-xs rounded-full border border-green-500/20">Market: Bullish</span></div>
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-purple-900/40 to-slate-900 border border-purple-500/30 p-6 rounded-2xl"><Target size={32} className="text-purple-400 mb-2"/><h3 className="text-4xl font-black text-white">{score || '--'}<span className="text-sm font-normal text-slate-500">/100</span></h3><p className="text-xs text-purple-300 mt-1">Viral Score</p></div>
          <div id="strat-trends" className="bg-slate-800/50 border border-white/10 p-6 rounded-2xl col-span-2"><h4 className="text-white font-bold mb-4 flex items-center gap-2"><TrendingUp size={18}/> Trending Topics</h4><div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{TRENDS_DATA.map((t, i) => (<div key={i} className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg border border-white/5 hover:border-blue-500/50 transition-colors"><span className="text-white font-bold text-sm">{t.tag}</span><span className="text-green-400 text-xs font-bold">{t.growth}</span></div>))}</div></div>
       </div>
       <div id="strat-steps" className="grid grid-cols-1 lg:grid-cols-3 gap-6"><div className="lg:col-span-2 bg-slate-800/30 border border-white/10 p-6 rounded-2xl"><h3 id="strat-predictor" className="font-bold text-white mb-4 flex gap-2"><Zap size={18} className="text-yellow-400"/> AI Predictor</h3><div className="bg-slate-900/50 p-4 rounded-xl border border-white/5"><textarea placeholder="Masukkan ide konten atau caption..." className="w-full bg-transparent text-white text-sm focus:outline-none resize-none h-24"/><div className="flex justify-between pt-2 border-t border-white/5"><div className="flex gap-2"><span className="text-xs text-slate-400 flex items-center gap-1"><Smile size={12}/> Sentiment</span></div><button onClick={()=>{setLoading(true); setTimeout(()=>{setScore(88); setLoading(false)},1500)}} className="bg-purple-600 text-white px-4 py-1.5 rounded-lg text-xs font-bold">{loading?"Analyzing...":"Check Score"}</button></div></div></div>
          <div id="strat-competitor" className="bg-slate-800/30 border border-white/10 p-6 rounded-2xl"><h4 className="text-white font-bold mb-4">Competitor Spy</h4><div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg"><div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">C</div><div><p className="text-sm font-bold text-white">CoffeeBrandX</p><p className="text-xs text-slate-400">Baru upload Reels (10m lalu)</p></div></div></div>
       </div>
    </div>
  );
};

const ViewKOL = ({ addNotification }) => {
    const [filters, setFilters] = useState({cat: 'All', price: 'All', search: ''});
    const filtered = MOCK_KOLS.filter(k => 
        (filters.cat === 'All' || k.category === filters.cat) &&
        (filters.price === 'All' || (filters.price === 'Micro' ? k.price < 500000 : k.price >= 500000)) &&
        k.name.toLowerCase().includes(filters.search.toLowerCase())
    );

    return (
        <div className="space-y-6 pb-24 animate-in fade-in duration-500">
            <div className="flex justify-between items-center"><h2 className="text-2xl font-bold text-white">KOL Collaboration</h2><button className="px-4 py-2 bg-yellow-600 hover:bg-yellow-500 text-white rounded-lg font-bold text-sm flex gap-2 shadow-lg"><Megaphone size={16}/> Kampanye Baru</button></div>
            <div id="kol-filter" className="bg-slate-800/50 p-4 rounded-xl border border-white/5 flex flex-col md:flex-row gap-4 items-center"><div className="flex items-center gap-2 text-slate-400 font-bold"><Filter size={16}/> Filter:</div><select onChange={e=>setFilters({...filters, cat:e.target.value})} className="bg-slate-900 border border-slate-700 text-white text-sm rounded-lg px-3 py-2 focus:border-purple-500 outline-none"><option value="All">Semua Kategori</option><option value="F&B">F&B</option><option value="Fashion">Fashion</option><option value="Technology">Technology</option></select><select onChange={e=>setFilters({...filters, price:e.target.value})} className="bg-slate-900 border border-slate-700 text-white text-sm rounded-lg px-3 py-2 focus:border-purple-500 outline-none"><option value="All">Semua Harga</option><option value="Micro">Micro (&lt;500rb)</option><option value="Macro">Macro (&gt;500rb)</option></select><div className="flex-1 relative w-full"><Search className="absolute left-3 top-2.5 text-slate-500" size={16}/><input onChange={e=>setFilters({...filters, search:e.target.value})} type="text" placeholder="Cari influencer..." className="w-full bg-slate-900 border border-slate-700 text-white text-sm rounded-lg pl-9 pr-4 py-2 focus:border-purple-500 outline-none"/></div></div>
            <div id="kol-list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{filtered.map(k => (<div key={k.id} className="bg-slate-800/30 border border-white/10 p-5 rounded-2xl relative group hover:border-yellow-500/50 transition-all"><div className="absolute top-4 right-4 text-yellow-500"><Star size={16}/></div><div className="flex items-center gap-4 mb-4"><div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full p-0.5"><div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center text-lg font-bold text-white uppercase">{k.name.substring(0,2)}</div></div><div><h4 className="text-white font-bold">{k.name}</h4><p className="text-xs text-purple-400">{k.handle}</p><div className="flex gap-1 mt-1">{k.tags.map((t,i)=><span key={i} className="text-[10px] bg-slate-700 px-2 py-0.5 rounded-full text-slate-300">{t}</span>)}</div></div></div><div className="grid grid-cols-2 gap-2 mb-4 p-3 bg-slate-900/50 rounded-xl"><div className="text-center"><p className="text-[10px] text-slate-500 uppercase font-bold">Followers</p><p className="text-white font-bold text-sm">{k.followers}</p></div><div className="text-center border-l border-slate-700"><p className="text-[10px] text-slate-500 uppercase font-bold">ER</p><p className="text-green-400 font-bold text-sm">{k.er}</p></div></div><div className="flex justify-between items-center"><div><p className="text-[10px] text-slate-500">Mulai dari</p><p className="text-white font-bold">Rp {k.price.toLocaleString()}</p></div><button onClick={()=>addNotification('success', 'Proposal terkirim!')} className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-lg transition-colors">Kontak</button></div></div>))}</div>
        </div>
    );
};

const ViewSubscription = ({ addNotification }) => {
  const [customFeatures, setCustomFeatures] = useState({});
  const toggleFeature = (id) => setCustomFeatures(prev => ({ ...prev, [id]: !prev[id] }));
  const calculateTotal = () => ALACARTE_FEATURES.reduce((acc, f) => customFeatures[f.id] ? acc + f.price : acc, 0);
  const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(p);

  return (
    <div className="space-y-12 pb-24 animate-in fade-in duration-500">
      <div className="text-center max-w-3xl mx-auto"><h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Pilih Paket Berlangganan</h2><p className="text-slate-400 text-sm">Mulai gratis atau buat paket custom sesuai kebutuhan.</p></div>
      <div id="sub-plans" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">{PLANS.map((plan, idx) => (<div key={idx} className={`relative bg-[#1a1b26] border ${plan.color} rounded-2xl p-6 flex flex-col transition-transform hover:-translate-y-2 hover:shadow-lg hover:shadow-purple-500/10`}>{plan.tag && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-full">{plan.tag}</div>}<div className="mb-6"><h3 className="text-lg font-bold text-white">{plan.name}</h3><div className="flex items-end gap-1"><span className="text-2xl font-bold text-white">{plan.price}</span><span className="text-xs text-slate-500 mb-1">{plan.period}</span></div></div><div className="flex-1 space-y-3 mb-8">{plan.features.map((f, i) => (<div key={i} className="flex gap-2 text-xs text-slate-300"><Check size={14} className="text-green-500 shrink-0"/>{f}</div>))}</div><button onClick={() => addNotification('success', `Paket ${plan.name} dipilih`)} className={`w-full py-2.5 rounded-lg text-sm font-bold ${plan.highlight ? 'bg-purple-600 text-white' : 'bg-slate-800 text-white border border-white/10'}`}>Pilih</button></div>))}</div>
      <div id="sub-calculator" className="bg-slate-900 border border-white/10 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-3 shadow-2xl"><div className="lg:col-span-2 p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-white/10"><div className="flex items-center gap-3 mb-6"><div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl"><Calculator size={24} /></div><div><h3 className="text-xl font-bold text-white">Metode A La Carte</h3><p className="text-slate-400 text-xs">Bayar fitur yang Anda butuhkan saja.</p></div></div><div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{ALACARTE_FEATURES.map((feat) => (<div key={feat.id} onClick={() => toggleFeature(feat.id)} className={`p-4 rounded-xl border cursor-pointer flex items-center gap-3 ${customFeatures[feat.id] ? 'bg-blue-900/20 border-blue-500' : 'bg-slate-800/30 border-white/5 hover:bg-slate-800'}`}><div className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ${customFeatures[feat.id] ? 'bg-blue-500 border-blue-500' : 'border-slate-600'}`}>{customFeatures[feat.id] && <Check size={12} className="text-white"/>}</div><div><h4 className="text-sm font-bold text-white">{feat.name}</h4><span className="text-xs text-blue-400">{formatPrice(feat.price)}</span></div></div>))}</div></div><div className="p-6 md:p-8 bg-slate-900/50 flex flex-col justify-between h-full"><div><h4 className="font-bold text-white mb-4 flex items-center gap-2"><ShoppingCart size={18}/> Ringkasan</h4><div className="space-y-2 mb-4">{Object.keys(customFeatures).length === 0 ? <p className="text-xs text-slate-500 italic text-center py-4">Belum ada fitur dipilih.</p> : ALACARTE_FEATURES.filter(f => customFeatures[f.id]).map(f => <div key={f.id} className="flex justify-between text-xs text-slate-300"><span>{f.name}</span><span>{formatPrice(f.price)}</span></div>)}</div></div><div><div className="flex justify-between items-end mb-4"><span className="text-slate-400 text-sm">Total Bulanan</span><span className="text-2xl font-bold text-white">{formatPrice(calculateTotal())}</span></div><button disabled={calculateTotal()===0} onClick={()=>addNotification('success', 'Paket Custom aktif!')} className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl disabled:opacity-50">Langganan Sekarang</button></div></div></div>
    </div>
  );
};

const ViewLiveStream = () => (
    <div id="live-hero" className="h-[60vh] flex flex-col items-center justify-center text-center pb-24 animate-in fade-in duration-500">
        <div className="w-24 h-24 bg-purple-900/30 rounded-full flex items-center justify-center mb-6 animate-pulse"><Video size={48} className="text-purple-400"/></div>
        <h2 className="text-3xl font-bold text-white mb-2">AI Live Host Studio</h2>
        <p className="text-slate-400 max-w-md">Fitur streaming dengan avatar AI sedang dalam pengembangan. Avatar Anda akan bisa berjualan 24/7 tanpa henti.</p>
        <button className="mt-8 px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold text-sm transition-all border border-white/10">Beritahu Saya Saat Rilis</button>
    </div>
);

// ==========================================
// 5. MAIN APP SHELL
// ==========================================

const HypeItApp = () => {
  const [activeTab, setActiveTab] = useState('planner');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDocsOpen, setIsDocsOpen] = useState(false);
  const [docsInitialTab, setDocsInitialTab] = useState('user-guide');
  const [notifications, setNotifications] = useState([]);
  const [isFloatingDockOpen, setIsFloatingDockOpen] = useState(false);
  const [isTourActive, setIsTourActive] = useState(false);

  // Trigger tour logic on tab change
  useEffect(() => {
    if (TOUR_STEPS[activeTab]) {
        setIsTourActive(false);
        setTimeout(() => setIsTourActive(true), 300);
    } else {
        setIsTourActive(false);
    }
  }, [activeTab]);

  const addNotification = (type, message) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, type, message }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 3000);
  };

  const openDocs = (tab) => {
      setDocsInitialTab(tab);
      setIsDocsOpen(true);
      setIsFloatingDockOpen(false);
  };

  const handleTabChange = (tab) => {
      setActiveTab(tab);
      setIsMobileMenuOpen(false);
  };

  const renderContent = () => {
    const props = { addNotification };
    switch (activeTab) {
      case 'planner': return <ViewPlanner onAutoFill={()=>{}} {...props} />;
      case 'generator': return <ViewGenerator {...props} />;
      case 'brand': return <ViewBrand {...props} />;
      case 'analytics': return <ViewAnalytics {...props} />;
      case 'strategy': return <ViewStrategy {...props} />;
      case 'kol': return <ViewKOL {...props} />;
      case 'livestream': return <ViewLiveStream />;
      case 'subscription': return <ViewSubscription {...props} />;
      default: return <ViewPlanner onAutoFill={()=>{}} {...props} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#0f1016] text-slate-200 font-sans overflow-hidden selection:bg-purple-500 selection:text-white relative">
      
      <ToastContainer notifications={notifications} />
      <InteractiveTour steps={TOUR_STEPS[activeTab]} isActive={isTourActive} onComplete={() => setIsTourActive(false)} />
      <DocumentationModal isOpen={isDocsOpen} onClose={() => setIsDocsOpen(false)} initialTab={docsInitialTab} />

      {/* Floating Action Dock */}
      <div className="fixed bottom-6 right-6 z-[55] flex flex-col items-end gap-3">
          {isFloatingDockOpen && (
            <div className="flex flex-col gap-2 mb-2 animate-in slide-in-from-bottom-4">
                <button onClick={() => openDocs('user-guide')} className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded-full shadow-lg text-xs font-bold"><LifeBuoy size={16}/> Panduan</button>
                <button onClick={() => openDocs('mentoring')} className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-full shadow-lg text-xs font-bold"><GraduationCap size={16}/> Kelas</button>
                <button onClick={() => openDocs('uml')} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-full shadow-lg text-xs font-bold"><Code size={16}/> Teknis</button>
            </div>
          )}
          <button onClick={() => setIsFloatingDockOpen(!isFloatingDockOpen)} className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-105 ${isFloatingDockOpen ? 'bg-slate-700 rotate-45' : 'bg-gradient-to-r from-blue-600 to-purple-600'}`}><BookOpen size={24} className="text-white" /></button>
      </div>

      {isMobileMenuOpen && (<div className="fixed inset-0 bg-black/80 z-40 md:hidden backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />)}

      <div className={`fixed md:static inset-y-0 left-0 w-64 bg-[#14151f] border-r border-white/5 flex flex-col p-4 z-50 transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="flex items-center justify-between px-2 mb-8 mt-2">
          <div className="flex items-center gap-2"><div className="w-8 h-8 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-purple-500/30">H</div><span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">HYPEIT</span></div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="md:hidden text-slate-400"><X size={24} /></button>
        </div>
        
        <div className="space-y-1 flex-1 overflow-y-auto custom-scrollbar">
          <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Create</p>
          <SidebarItem icon={Calendar} label="Content Planner" active={activeTab === 'planner'} onClick={() => handleTabChange('planner')} />
          <SidebarItem icon={Wand2} label="AI Generator" active={activeTab === 'generator'} onClick={() => handleTabChange('generator')} />
          <SidebarItem icon={BarChart3} label="Analytics" active={activeTab === 'analytics'} onClick={() => handleTabChange('analytics')} />
          <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 mt-6">Growth</p>
          <SidebarItem icon={Target} label="Virality Strategy" active={activeTab === 'strategy'} onClick={() => handleTabChange('strategy')} />
          <SidebarItem icon={Palette} label="Brand Identity" active={activeTab === 'brand'} onClick={() => handleTabChange('brand')} />
          <SidebarItem icon={Megaphone} label="KOL Collab" active={activeTab === 'kol'} onClick={() => handleTabChange('kol')} />
          <SidebarItem icon={Video} label="AI Live Stream" active={activeTab === 'livestream'} onClick={() => handleTabChange('livestream')} />
          <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 mt-6">Settings</p>
          <SidebarItem icon={CreditCard} label="Subscription" active={activeTab === 'subscription'} onClick={() => handleTabChange('subscription')} />
        </div>

        <div className="mt-auto pt-4 border-t border-white/5">
            <div className="px-4 py-3 flex items-center gap-3 text-slate-400 hover:text-white cursor-pointer rounded-lg hover:bg-white/5">
                <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-xs font-bold text-white">U</div>
                <div className="flex-1 min-w-0"><p className="text-sm font-bold text-white truncate">UMKM Maju</p><p className="text-xs text-slate-500">Free Plan</p></div>
                <LogOut size={16} />
            </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col h-full relative w-full overflow-hidden">
        <header className="h-16 border-b border-white/5 bg-[#0f1016]/80 backdrop-blur flex items-center justify-between px-4 md:px-8 sticky top-0 z-20">
            <div className="flex items-center gap-4">
                <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-slate-400 hover:text-white"><Menu size={24} /></button>
                <h1 className="text-lg font-bold text-white capitalize">{activeTab.replace('-', ' ')}</h1>
            </div>
            <div className="flex items-center gap-4">
                <button className="p-2 text-slate-400 hover:text-white relative"><Bell size={20}/><span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span></button>
            </div>
        </header>
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 custom-scrollbar">
            {renderContent()}
            <footer className="mt-12 border-t border-white/5 pt-6 pb-20 md:pb-2 text-center"><p className="text-slate-500 text-xs font-medium">© 2025. Created with ❤️ by Rachdian.</p></footer>
        </main>
      </div>
    </div>
  );
};

export default HypeItApp;