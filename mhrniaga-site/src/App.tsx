import React, { useState } from "react";
import { Check, Building2, FileSpreadsheet, Users2, FileText, BadgeCheck, Handshake, ArrowRight, Phone, Mail, MapPin, ChevronRight, ClipboardList, Quote } from "lucide-react";
import { motion } from "framer-motion";

// ===== Brand System (Luxury) =====
const BRAND = {
  gold: "#C6A34F",
  goldSoft: "#E5D39A",
  charcoal: "#0B0B0C",
  charcoal2: "#141415",
  ivory: "#F8F7F3",
};

const btnPrimary = "inline-flex items-center gap-2 rounded-xl px-4 py-2 border border-["+BRAND.gold+"] bg-["+BRAND.charcoal+"] text-white hover:opacity-90";
const btnGhost = "inline-flex items-center gap-2 rounded-xl px-4 py-2 border border-["+BRAND.gold+"] text-["+BRAND.charcoal+"]";

// WhatsApp deep link (pre-filled message)
const whatsappLink = "https://wa.me/60109191811?text=Hi%20MHR%20Niaga%20Consultancy%2C%20saya%20berminat%20dengan%20servis%20anda.";

// ===== Logo =====
const LogoMark = () => (
  <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black tracking-tight" style={{ background: BRAND.gold, color: BRAND.charcoal }}>MHR</div>
);
const LogoWord = () => (
  <div className="leading-tight">
    <div className="font-semibold text-base">MHR NIAGA</div>
    <div className="text-xs tracking-[0.18em]" style={{ color: BRAND.gold }}>CONSULTANCY</div>
  </div>
);

// ===== Utility =====
const SectionTitle = ({ kicker, title, subtitle }: { kicker?: string; title: string; subtitle?: string }) => (
  <div className="max-w-2xl mx-auto text-center mb-10">
    {kicker && <p className="uppercase tracking-[0.22em] text-xs" style={{color:BRAND.gold}}>{kicker}</p>}
    <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">{title}</h2>
    {subtitle && <p className="mt-3 text-gray-600 leading-relaxed">{subtitle}</p>}
  </div>
);

const Pill = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm bg-white/85 backdrop-blur shadow-sm" style={{borderColor:BRAND.gold,color:BRAND.charcoal}}>
    {children}
  </span>
);

const Feature = ({ icon: Icon, title, items }: { icon: any; title: string; items: string[] }) => (
  <div className="rounded-2xl border p-6 bg-white shadow-sm hover:shadow-md transition-shadow" style={{borderColor:'#EAE7DC'}}>
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 rounded-xl" style={{background:'#F4F1E8'}}><Icon className="w-6 h-6" /></div>
      <h3 className="text-xl font-semibold">{title}</h3>
    </div>
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-gray-700">
          <Check className="w-5 h-5 mt-0.5" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const PriceCard = ({ tier, price, tagline, cta, features }: { tier: string; price: string; tagline: string; cta: string; features: string[] }) => (
  <div className="rounded-2xl border p-6 bg-white shadow-sm hover:shadow-md transition-all" style={{borderColor:'#EAE7DC'}}>
    <h3 className="text-xl font-semibold">{tier}</h3>
    <p className="text-gray-600 mt-1">{tagline}</p>
    <div className="my-5">
      <span className="text-3xl font-bold">{price}</span>
      <span className="text-gray-500"> / package</span>
    </div>
    <ul className="space-y-2 mb-6">
      {features.map((f, i) => (
        <li key={i} className="flex items-start gap-2 text-gray-700"><Check className="w-5 h-5 mt-0.5" />{f}</li>
      ))}
    </ul>
    <a href="#contact" className={btnPrimary}>
      {cta} <ArrowRight className="w-4 h-4" />
    </a>
  </div>
);

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="text-center">
    <div className="text-3xl font-semibold">{value}</div>
    <div className="text-gray-600 text-sm">{label}</div>
  </div>
);

const Testimonial = ({ quote, name, role }: { quote: string; name: string; role: string }) => (
  <div className="rounded-2xl border bg-white p-6" style={{borderColor:'#EAE7DC'}}>
    <Quote className="w-6 h-6 mb-3" />
    <p className="text-gray-700 leading-relaxed">“{quote}”</p>
    <div className="mt-4 font-semibold">{name}</div>
    <div className="text-sm text-gray-500">{role}</div>
  </div>
);

export default function App() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "Penubuhan Sdn Bhd", message: "" });
  const update = (k: string) => (e: any) => setForm({ ...form, [k]: e.target.value });
  const buildWALink = () => {
    const text = encodeURIComponent(
      `Nama: ${form.name}
Emel: ${form.email}
Telefon: ${form.phone}
Servis: ${form.service}
Mesej: ${form.message}`
    );
    return `https://wa.me/60109191811?text=${text}`;
  };
  const handleSubmit = () => {
    const link = buildWALink();
    if (typeof window !== "undefined") window.open(link, "_blank", "noopener");
  };

  return (
    <div className="min-h-screen" style={{ background: `radial-gradient(1200px 600px at 80% -10%, ${BRAND.goldSoft}20, transparent), linear-gradient(to bottom, ${BRAND.ivory}, #ffffff)` }}>
      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur border-b" style={{background:'rgba(255,255,255,0.75)', borderColor:'#EFEDE6'}}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 font-semibold text-lg tracking-tight">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black tracking-tight" style={{ background: BRAND.gold, color: BRAND.charcoal }}>MHR</div>
            <div className="leading-tight">
              <div className="font-semibold text-base">MHR NIAGA</div>
              <div className="text-xs tracking-[0.18em]" style={{ color: BRAND.gold }}>CONSULTANCY</div>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:opacity-80">Servis</a>
            <a href="#process" className="hover:opacity-80">Proses</a>
            <a href="#pricing" className="hover:opacity-80">Pakej</a>
            <a href="#faq" className="hover:opacity-80">FAQ</a>
            <a href="#contact" className="hover:opacity-80">Hubungi</a>
          </nav>
          <div className="flex items-center gap-2"> 
            <a href="https://wa.me/60109191811?text=Hi%20MHR%20Niaga%20Consultancy%2C%20saya%20berminat%20dengan%20servis%20anda." target="_blank" rel="noopener" className={btnGhost+" text-sm"}>WhatsApp</a>
            <a href="#contact" className={btnPrimary+" text-sm"}>Dapatkan Sebut Harga</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <Pill><BadgeCheck className="w-4 h-4" /> Konsultan Berdaftar Malaysia</Pill>
            <h1 className="mt-4 text-4xl md:text-5xl font-semibold leading-[1.1]">Daftar Sdn Bhd, Akaunting & HR — Semua di Satu Tempat</h1>
            <p className="mt-4 text-gray-700 leading-relaxed">Kami membantu syarikat baharu dan sedia ada: penubuhan Sdn Bhd (SSM), set‑up akaun & cukai, pengurusan HR (gaji, EPF/SOCSO/EIS/HRD), serta pendaftaran CIDB, MOF dan vendor (PETRONAS, FELDA dan lain‑lain).</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="https://wa.me/60109191811?text=Hi%20MHR%20Niaga%20Consultancy%2C%20saya%20berminat%20dengan%20servis%20anda." target="_blank" rel="noopener" className={btnPrimary}><Phone className="w-4 h-4" /> WhatsApp Kami</a>
              <a href="#services" className={btnGhost}><ChevronRight className="w-4 h-4" /> Lihat Servis</a>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-6">
              <Stat value="500+" label="Pendaftaran & Projek" />
              <Stat value="< 7 hari" label="Selesai Daftar Sdn Bhd*" />
              <Stat value="99%" label="Kepuasan Pelanggan" />
            </div>
            <p className="text-xs text-gray-500 mt-2">*Bergantung kepada kelulusan SSM & dokumen lengkap.</p>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl blur-2xl" style={{background:`linear-gradient(135deg, ${BRAND.gold}33, transparent)`}} />
            <div className="relative rounded-3xl border bg-white shadow-sm p-6" style={{borderColor:'#EAE7DC'}}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border p-4" style={{borderColor:'#EFEDE6'}}>
                  <div className="flex items-center gap-3 mb-2"><Building2 className="w-5 h-5" /><span className="font-medium">Sdn Bhd</span></div>
                  <p className="text-sm text-gray-600">Nama syarikat, setiausaha syarikat, alamat berdaftar.</p>
                </div>
                <div className="rounded-2xl border p-4" style={{borderColor:'#EFEDE6'}}>
                  <div className="flex items-center gap-3 mb-2"><FileSpreadsheet className="w-5 h-5" /><span className="font-medium">Akaunting</span></div>
                  <p className="text-sm text-gray-600">Lejar, penyata kewangan, SST/Tax, e‑Filing.</p>
                </div>
                <div className="rounded-2xl border p-4" style={{borderColor:'#EFEDE6'}}>
                  <div className="flex items-center gap-3 mb-2"><Users2 className="w-5 h-5" /><span className="font-medium">HR</span></div>
                  <p className="text-sm text-gray-600">Payroll, EPF/SOCSO/EIS, polisi & SOP HR.</p>
                </div>
                <div className="rounded-2xl border p-4" style={{borderColor:'#EFEDE6'}}>
                  <div className="flex items-center gap-3 mb-2"><Handshake className="w-5 h-5" /><span className="font-medium">Vendor</span></div>
                  <p className="text-sm text-gray-600">CIDB, MOF, PETRONAS, FELDA & lain‑lain.</p>
                </div>
              </div>
              <div className="mt-4 text-xs text-gray-500">Semua servis patuh garis panduan Malaysia.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <SectionTitle kicker="Servis Kami" title="Penyelesaian hujung‑ke‑hujung untuk syarikat anda" subtitle="Pilih modul yang diperlukan — atau biar kami uruskan semuanya dari penubuhan hingga pematuhan berterusan." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Feature icon={Building2} title="Penubuhan Sdn Bhd (SSM)" items={["Semakan & tempahan nama syarikat","Setiausaha syarikat (Company Secretary)","Alamat berdaftar & buku daftar statutori","Pembukaan akaun bank & resolusi lembaga"]} />
          <Feature icon={FileSpreadsheet} title="Akaunting & Cukai" items={["Set‑up akaun (Chart of Accounts)","Kemas kini bulanan & penyata kewangan","SST, CP204, e‑Filing & penyelarasan cukai","Perisian akaun & dashboard kewangan"]} />
          <Feature icon={Users2} title="Pengurusan HR" items={["Payroll, PCB, EPF, SOCSO, EIS, HRD","Kontrak kerja, handbook & SOP","Time‑attendance & claim policy","Pematuhan Akta Kerja 1955 (pindaan)"]} />
          <Feature icon={FileText} title="Company Profile & Dokumen" items={["Reka bentuk company profile profesional","Profil tender (JKR/TNB/Gov) & katalog","SOP operasi & borang dalaman","Slide pembentangan & templat korporat"]} />
          <Feature icon={BadgeCheck} title="Daftar CIDB & Lesen Kontraktor" items={["Permohonan baharu/renewal G1–G7","SPKK, PPK, STB & Kad Hijau","Kelas, pengkhususan & dokumen sokongan","Pematuhan OSH & garis panduan CIDB"]} />
          <Feature icon={Handshake} title="Daftar MOF & Vendor Korporat" items={["Pendaftaran MOF / ePerolehan","Vendor PETRONAS, FELDA, TNB, JKR dan lain‑lain","Senarai semak dokumen & submission portal","Bimbingan audit & pematuhan vendor"]} />
        </div>
      </section>

      {/* Ribbon CTA */}
      <section className="py-10" style={{background:BRAND.charcoal2, color:'white'}}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="uppercase tracking-[0.22em] text-xs" style={{color:BRAND.gold}}>Ready to start?</div>
            <h3 className="text-2xl font-semibold">Semak kelayakan & kos — percuma</h3>
          </div>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-xl px-4 py-2" style={{background:BRAND.gold, color:BRAND.charcoal}}>Hubungi Kami <ArrowRight className="w-4 h-4" /></a>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <SectionTitle kicker="Cara Kami Bekerja" title="Proses ringkas, hasil profesional" />
        <div className="grid md:grid-cols-4 gap-6">
          {[{ step: "1", title: "Penilaian", desc: "Panggilan 15–30 minit untuk faham keperluan & skop kerja." },{ step: "2", title: "Senarai Semak", desc: "Kami hantar checklist dokumen & jadual masa kerja." },{ step: "3", title: "Penyediaan", desc: "Kami sediakan draf, submission portal & komunikasi pihak berkuasa." },{ step: "4", title: "Serahan", desc: "Laporan akhir, akses portal & bimbingan selepas serahan." },].map((s) => (
            <div key={s.step} className="rounded-2xl border p-6 bg-white shadow-sm" style={{borderColor:'#EAE7DC'}}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-semibold mb-4" style={{background:BRAND.gold,color:BRAND.charcoal}}>{s.step}</div>
              <h3 className="font-semibold mb-1">{s.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <SectionTitle kicker="Pakej & Anggaran" title="Telus, fleksibel dan boleh diubah ikut keperluan" subtitle="Harga akhir bergantung kepada skop, dokumen dan pematuhan pihak berkuasa. Hubungi kami untuk sebut harga rasmi." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <PriceCard tier="Penubuhan Sdn Bhd" price="RM 1,9xx" tagline="Termasuk setiausaha syarikat 1 tahun & alamat berdaftar*" cta="Minta Sebut Harga" features={["Semakan nama & pendaftaran SSM","Dokumen perlembagaan (Constitution)","Set‑up resolusi & minit mesyuarat","Bantuan buka akaun bank & e‑SSM"]} />
          <PriceCard tier="Akaunting Bulanan" price="Dari RM 3xx" tagline="SME siap laporan bulanan & penyata tahunan" cta="Tanya Pakej" features={["Lejar, bank reconciliation & invoice","Penyata P&L, Kunci Kira‑kira & Cashflow","SST / e‑Filing (opsyen)","Akses dashboard kewangan"]} />
          <PriceCard tier="HR & Payroll" price="Dari RM 4xx" tagline="Payroll + PCB, EPF, SOCSO, EIS, HRD" cta="Dapatkan Quotation" features={["Payroll & statutory submission","Kontrak, handbook & polisi","Claim/leave & time‑attendance setup","Audit pematuhan HR"]} />
          <PriceCard tier="CIDB / MOF / Vendor" price="Custom" tagline="Pendaftaran dan bimbingan hujung‑ke‑hujung" cta="Semak Kelayakan" features={["Senarai semak dokumen","Isi & hantar portal","Sokongan semakan & audit","Latihan pematuhan dalaman"]} />
          <PriceCard tier="Company Profile" price="Dari RM 1,2xx" tagline="Reka bentuk premium siap cetak & digital" cta="Minta Sampel" features={["Template profesional tersuai","Copywriting asas & visual brand","Versi PDF & PowerPoint","Cetakan opsyenal (berbayar)"]} />
        </div>
        <p className="text-xs text-gray-500 mt-4">*Tertakluk kepada terma. Semua harga indikatif sahaja.</p>
      </section>

      {/* Proof / Logos */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <div className="rounded-2xl border bg-white p-6 flex flex-wrap items-center justify-center gap-6 text-gray-500" style={{borderColor:'#EAE7DC'}}>
          <span className="text-sm">Berpengalaman dengan submission portal:</span>
          <Pill>SSM</Pill>
          <Pill>CIDB</Pill>
          <Pill>ePerolehan (MOF)</Pill>
          <Pill>PETRONAS</Pill>
          <Pill>FELDA</Pill>
          <Pill>JKR</Pill>
          <Pill>TNB</Pill>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <SectionTitle kicker="Testimoni" title="Apa kata pelanggan" />
        <div className="grid md:grid-cols-3 gap-6">
          <Testimonial quote="Syarikat kami disiapkan dengan cepat. Dokumentasi lengkap & komunikasi mantap." name="Aiman R." role="Pengarah, syarikat pembinaan" />
          <Testimonial quote="Akaun bulanan jelas & mudah difahami. Audit pun lebih tenang." name="Nadia L." role="Pengurus Kewangan" />
          <Testimonial quote="Berjaya daftar vendor dan menang tender kecil pertama kami." name="Hafiz S." role="Usahawan SME" />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <SectionTitle kicker="Soalan Lazim" title="Jawapan pantas" />
        <div className="grid md:grid-cols-2 gap-6">
          {[{ q: "Berapa lama proses daftar Sdn Bhd?", a: "Kebiasaannya 3–7 hari bekerja selepas dokumen lengkap & kelulusan nama SSM." },{ q: "Boleh saya ambil modul tertentu sahaja?", a: "Boleh. Semua servis boleh ditempah secara berasingan atau sebagai pakej bersepadu." },{ q: "Adakah anda uruskan SST & cukai pendapatan?", a: "Ya, kami uruskan SST (jika berkenaan), CP204 & e‑Filing dengan jadual pematuhan." },{ q: "Apa vendor yang anda boleh bantu daftar?", a: "MOF/ePerolehan, CIDB, serta vendor PETRONAS, FELDA, TNB, JKR dan lain‑lain mengikut industri anda." },{ q: "Bolehkah bantu reka Company Profile?", a: "Ya, termasuk copywriting asas, visual brand, dan fail siap cetak/digital (PDF/PPT)." },{ q: "Adakah konsultasi awal percuma?", a: "Kami sediakan konsultasi awal tanpa komitmen untuk semak kesesuaian & skop." },].map((f, i) => (
            <div key={i} className="rounded-2xl border p-6 bg-white" style={{borderColor:'#EAE7DC'}}>
              <h3 className="font-medium mb-2">{f.q}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <SectionTitle kicker="Hubungi Kami" title="Sebut harga & semakan kelayakan percuma" subtitle="Isi borang ringkas ini — kami akan hubungi anda dalam 1 hari bekerja." />
        <div className="grid md:grid-cols-2 gap-8">
          <form className="rounded-2xl border p-6 bg-white shadow-sm space-y-4" style={{borderColor:'#EAE7DC'}}>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Nama Penuh</label>
                <input className="mt-1 w-full rounded-xl border px-3 py-2" placeholder="Contoh: Mohamad Hariz" value={form.name} onChange={update('name')} />
              </div>
              <div>
                <label className="text-sm font-medium">Emel</label>
                <input type="email" className="mt-1 w-full rounded-xl border px-3 py-2" placeholder="you@company.com" value={form.email} onChange={update('email')} />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">No. Telefon</label>
                <input className="mt-1 w-full rounded-xl border px-3 py-2" placeholder="01X‑XXXXXXX" value={form.phone} onChange={update('phone')} />
              </div>
              <div>
                <label className="text-sm font-medium">Jenis Servis</label>
                <select className="mt-1 w-full rounded-xl border px-3 py-2" value={form.service} onChange={update('service')}>
                  <option>Penubuhan Sdn Bhd</option>
                  <option>Akaunting & Cukai</option>
                  <option>HR & Payroll</option>
                  <option>Company Profile</option>
                  <option>CIDB</option>
                  <option>MOF / ePerolehan</option>
                  <option>Vendor (PETRONAS/FELDA/TNB/JKR)</option>
                  <option>Lain‑lain</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Mesej</label>
              <textarea className="mt-1 w-full rounded-xl border px-3 py-2 min-h-[120px]" placeholder="Ceritakan keperluan anda & tarikh sasaran." value={form.message} onChange={update('message')} />
            </div>
            <button type="button" onClick={handleSubmit} className={btnPrimary}>
              Hantar Pertanyaan <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-xs text-gray-500">Dengan menghantar borang ini anda bersetuju dengan dasar privasi kami.</p>
          </form>

          <div className="rounded-2xl border p-6 bg-white shadow-sm" style={{borderColor:'#EAE7DC'}}>
            <h3 className="font-semibold mb-4">Butiran Syarikat</h3>
            <div className="space-y-3 text-gray-700">
              <div className="flex items-start gap-3"><Phone className="w-5 h-5 mt-0.5" /><div>
                <div className="font-medium">Hotline</div>
                <div>+60 10-919 1811</div>
              </div></div>
              <div className="flex items-start gap-3"><Mail className="w-5 h-5 mt-0.5" /><div>
                <div className="font-medium">Emel</div>
                <div>mhrniaga@gmail.com</div>
              </div></div>
              <div className="flex items-start gap-3"><MapPin className="w-5 h-5 mt-0.5" /><div>
                <div className="font-medium">Alamat</div>
                <div>E-4-17 Tiara Duta Condo, 68000 Ampang, Selangor</div>
              </div></div>
              <div className="flex items-start gap-3"><ClipboardList className="w-5 h-5 mt-0.5" /><div>
                <div className="font-medium">SSM</div>
                <div>MHR Niaga Consultancy (SSM: 002773058-A)</div>
              </div></div>
            </div>
            <div className="mt-6 rounded-xl border p-4" style={{background:'#F6F4EE', borderColor:'#EAE7DC'}}>
              <p className="text-sm text-gray-600">Nota: Sila kemas kini butiran ini dengan maklumat syarikat anda (nama, SSM, telefon, emel & alamat sebenar).</p>
            </div>
            <div className="mt-6 rounded-2xl overflow-hidden border" style={{borderColor:'#EAE7DC'}}>
              <iframe title="Lokasi MHR Niaga Consultancy" src="https://www.google.com/maps?q=E-4-17%20Tiara%20Duta%20Condo%2C%2068000%20Ampang%2C%20Selangor&output=embed" width="100%" height="280" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <a href="https://wa.me/60109191811?text=Hi%20MHR%20Niaga%20Consultancy%2C%20saya%20berminat%20dengan%20servis%20anda." target="_blank" rel="noopener" className="fixed bottom-6 right-6 inline-flex items-center gap-2 rounded-full px-4 py-3 shadow-lg" style={{background:BRAND.gold, color:BRAND.charcoal}}>
        <Phone className="w-5 h-5" /> Chat WhatsApp
      </a>

      {/* Footer */}
      <footer style={{background:BRAND.charcoal, color:'#EEE'}}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black tracking-tight" style={{ background: BRAND.gold, color: BRAND.charcoal }}>MHR</div>
              <div className="leading-tight">
                <div className="font-semibold text-base">MHR NIAGA</div>
                <div className="text-xs tracking-[0.18em]" style={{ color: BRAND.gold }}>CONSULTANCY</div>
              </div>
            </div>
            <p className="opacity-80">Rakan profesional anda untuk pendaftaran syarikat, akaunting, HR dan pendaftaran vendor di Malaysia.</p>
          </div>
          <div>
            <div className="font-semibold mb-3" style={{color:BRAND.gold}}>Servis</div>
            <ul className="space-y-2 opacity-90">
              <li><a href="#services" className="hover:underline">Penubuhan Sdn Bhd</a></li>
              <li><a href="#services" className="hover:underline">Akaunting & Cukai</a></li>
              <li><a href="#services" className="hover:underline">HR & Payroll</a></li>
              <li><a href="#services" className="hover:underline">CIDB / MOF / Vendor</a></li>
              <li><a href="#services" className="hover:underline">Company Profile</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-3" style={{color:BRAND.gold}}>Sumber</div>
            <ul className="space-y-2 opacity-90">
              <li><a href="#faq" className="hover:underline">FAQ</a></li>
              <li><a href="#process" className="hover:underline">Proses</a></li>
              <li><a href="#pricing" className="hover:underline">Pakej</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-3" style={{color:BRAND.gold}}>Hubungi</div>
            <ul className="space-y-2 opacity-90">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> +60 10-919 1811</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> mhrniaga@gmail.com</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Kuala Lumpur</li>
            </ul>
          </div>
        </div>
        <div className="text-center text-xs py-6" style={{background:BRAND.charcoal2, color:'#B9B9B9'}}>© {new Date().getFullYear()} MHR NIAGA CONSULTANCY. All rights reserved.</div>
      </footer>
    </div>
  );
}
