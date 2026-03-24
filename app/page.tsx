'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Award, 
  ChevronRight, 
  Moon, 
  Sun, 
  Menu, 
  X,
  Send,
  CheckCircle2,
  Linkedin,
  Instagram,
  Coffee
} from 'lucide-react'

// --- DATA SOURCE (Based on CV) ---
const DATA = {
  profile: {
    name: "Nabil Firman Nayaka",
    title: "English Education Student & Tutor",
    bio: "Mahasiswa Universitas Muhammadiyah Surakarta semester 3 dari jurusan Pendidikan Bahasa Inggris. Bertekad memberikan energi positif dan kontribusi profesional melalui kolaborasi tim untuk mencapai tujuan bersama.",
    avatar: "/images/nabilfoto.JPEG",
  },
  contact: {
    phone: "+62 896-2142-3322",
    whatsapp: "6289621423322",
    email: "nabilfirman365@gmail.com",
    address: "Perum Badran Mulyo Indah RT 02/RW 14, Lalung, Karanganyar",
    mapsUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15818.889363065604!2d110.932976!3d-7.605151!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a18f8d6896e67%3A0x4027a763a110020!2sKaranganyar%2C%20Karanganyar%20Regency%2C%20Central%20Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
  },
  education: [
    {
      institution: "Universitas Muhammadiyah Surakarta",
      period: "2024 - Sekarang",
      major: "Pendidikan Bahasa Inggris",
      details: "Mahasiswa Semester 3, Fakultas Keguruan dan Ilmu Pendidikan."
    },
    {
      institution: "SMAN 1 Karanganyar",
      period: "2020 - 2023",
      major: "Jurusan IPA",
      details: "Lulusan Sekolah Menengah Atas dengan konsentrasi Ilmu Pengetahuan Alam."
    }
  ],
  skills: [
    "Komunikasi yang baik", "Leadership", "Responsibility", 
    "Teamwork", "Problem Solving", "Microsoft Office", "Spreadsheet"
  ],
  experience: [
    {
      role: "Tutor / Mentor",
      company: "Saturday English Gathering (SEGA)",
      period: "September 2025 - Sekarang",
      description: "Mendampingi mahasiswa dalam memahami materi pelajaran dan mengembangkan keterampilan belajar dengan metode yang disesuaikan."
    },
    {
      role: "PIC (Hybrid) Photobox",
      company: "Snapobox (TETRA Coffee & Anak Panah Kopi)",
      period: "Mei 2025 - Sekarang",
      description: "Bertanggung jawab atas operasional teknis, manajemen inventaris kertas, kebersihan area, dan input data melalui Spreadsheet."
    },
    {
      role: "Operator Photobox",
      company: "Snapobox (TETRA Coffee & Almamater Coffee)",
      period: "Juli 2024 - Mei 2025",
      description: "Menangani kendala error pada mesin photobox dan memberikan pelayanan prima kepada pelanggan di lokasi."
    },
    {
      role: "Cook Helper",
      company: "Nice Space Fried Chicken",
      period: "Februari - Juli 2024",
      description: "Membantu staf cooker dalam persiapan dapur dan memastikan kualitas pelayanan terbaik untuk pelanggan."
    }
  ],
  courses: [
    { name: "English Language - Language Center", year: "2023" }
  ]
}

// --- COMPONENTS ---
const SectionHeading = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="mb-12 text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-bold mb-4"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-muted-foreground max-w-2xl mx-auto"
      >
        {subtitle}
      </motion.p>
    )}
    <div className="w-20 h-1.5 bg-primary mx-auto mt-6 rounded-full" />
  </div>
)

const Card = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className={`bg-card text-card-foreground border rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 ${className}`}
  >
    {children}
  </motion.div>
)

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode)

  const navLinks = [
    { name: 'Tentang', href: '#about' },
    { name: 'Edukasi', href: '#education' },
    { name: 'Pengalaman', href: '#experience' },
    { name: 'Kontak', href: '#contact' },
  ]

  if (!mounted) return null

  return (
    <div className={`${isDarkMode ? 'dark' : ''} selection:bg-primary/30`}>
      <div className="min-h-screen bg-background text-foreground font-sans transition-colors duration-500">
        
        {/* Navigation */}
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-md border-b py-3' : 'bg-transparent py-5'}`}>
          <div className="container mx-auto px-6 flex justify-between items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xl font-bold tracking-tighter"
            >
              NABIL FIRMAN
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-sm font-medium hover:text-primary transition-colors">
                  {link.name}
                </a>
              ))}
              <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-muted transition-colors">
                {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>

            {/* Mobile Toggle */}
            <div className="md:hidden flex items-center space-x-4">
              <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-muted transition-colors">
                {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Overlay */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden bg-background border-b"
              >
                <div className="flex flex-col p-6 space-y-4 text-center">
                  {navLinks.map((link) => (
                    <a 
                      key={link.name} 
                      href={link.href} 
                      onClick={() => setIsMenuOpen(false)}
                      className="text-lg font-medium py-2"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="flex flex-col items-center text-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="relative mb-8"
              >
                <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-primary p-1">
                  <div className="w-full h-full rounded-full bg-muted flex items-center justify-center overflow-hidden">
                    <img src={DATA.profile.avatar} alt={DATA.profile.name} className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground p-2 rounded-xl shadow-lg">
                  <Award size={20} />
                </div>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
              >
                {DATA.profile.name}
              </motion.h1>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center space-x-2 text-xl md:text-2xl text-muted-foreground mb-8"
              >
                <Coffee size={24} className="text-primary" />
                <span>{DATA.profile.title}</span>
              </motion.div>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="max-w-2xl text-lg text-muted-foreground mb-10 leading-relaxed"
              >
                {DATA.profile.bio}
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap justify-center gap-4"
              >
                <a href={`https://wa.me/${DATA.contact.whatsapp}?text=Halo%20Nabil,%20saya%20ingin%20menghubungi%20Anda.`} target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-bold hover:scale-105 transition-transform flex items-center">
                  Hubungi Saya <ChevronRight size={18} className="ml-2" />
                </a>
                <a href="#experience" className="px-8 py-3 bg-secondary text-secondary-foreground rounded-full font-bold hover:bg-secondary/80 transition-all">
                  Lihat Pengalaman
                </a>
              </motion.div>
            </div>
          </div>

          {/* Background Decorative Elements */}
          <div className="absolute top-1/4 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 -right-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        </section>

        {/* Marquee Text */}
        <div className="py-10 bg-primary/5 border-y overflow-hidden whitespace-nowrap">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="flex space-x-12 text-2xl font-bold opacity-30 uppercase tracking-[0.2em]"
          >
            <span>• Leadership • Communication • Tutoring • Management • Teamwork • Responsibility • Leadership • Communication • Tutoring • Management • Teamwork • Responsibility</span>
          </motion.div>
        </div>

        {/* About & Skills */}
        <section id="about" className="py-24">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-3xl font-bold mb-6">Profil Profesional</h3>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Sebagai mahasiswa Pendidikan Bahasa Inggris yang berdedikasi, saya memiliki minat besar dalam pengembangan kapasitas diri melalui pengalaman praktis di berbagai bidang, mulai dari edukasi hingga operasional bisnis.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-primary/10 text-primary rounded-lg">
                      <CheckCircle2 size={20} />
                    </div>
                    <span>Tutor Bahasa Inggris Berpengalaman</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-primary/10 text-primary rounded-lg">
                      <CheckCircle2 size={20} />
                    </div>
                    <span>Manajemen Data & Operasional</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-primary/10 text-primary rounded-lg">
                      <CheckCircle2 size={20} />
                    </div>
                    <span>Adaptabilitas Tinggi dalam Berbagai Tim</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4"
              >
                {DATA.skills.map((skill) => (
                  <div key={skill} className="p-4 bg-card border rounded-xl flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="font-medium">{skill}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Education & Experience Section */}
        <section id="education" className="py-24 bg-muted/30">
          <div className="container mx-auto px-6">
            <SectionHeading subtitle="Jejak akademik dan pengembangan diri melalui kursus intensif.">
              Pendidikan & Sertifikasi
            </SectionHeading>
            
            <div className="max-w-4xl mx-auto space-y-8">
              {DATA.education.map((item, idx) => (
                <Card key={idx} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center text-primary mb-2">
                      <GraduationCap size={20} className="mr-2" />
                      <span className="text-sm font-bold uppercase tracking-wider">{item.period}</span>
                    </div>
                    <h4 className="text-xl font-bold">{item.institution}</h4>
                    <p className="text-primary font-medium">{item.major}</p>
                    <p className="text-muted-foreground mt-2">{item.details}</p>
                  </div>
                </Card>
              ))}
              
              {DATA.courses.map((course, idx) => (
                <div key={idx} className="p-4 border border-dashed rounded-xl flex items-center justify-between bg-background">
                  <div className="flex items-center space-x-3">
                    <Award className="text-primary" />
                    <span className="font-semibold">{course.name}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{course.year}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-24">
          <div className="container mx-auto px-6">
            <SectionHeading subtitle="Riwayat kontribusi profesional di berbagai industri.">
              Pengalaman Kerja
            </SectionHeading>

            <div className="relative border-l-2 border-primary/20 ml-4 md:ml-0 md:left-1/2 md:-translate-x-1/2 max-w-5xl mx-auto py-8">
              {DATA.experience.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative mb-12 md:w-1/2 ${idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto md:text-left'}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute top-0 w-8 h-8 bg-primary rounded-full border-4 border-background -left-[17px] z-10 hidden md:block" style={{ left: idx % 2 === 0 ? 'auto' : '-16px', right: idx % 2 === 0 ? '-16px' : 'auto' }} />
                  
                  <Card className="hover:border-primary/50">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full mb-3">
                      {exp.period}
                    </span>
                    <h4 className="text-xl font-bold mb-1">{exp.role}</h4>
                    <p className="text-primary font-medium mb-3 flex items-center gap-2" style={{ justifyContent: idx % 2 === 0 ? 'flex-end' : 'flex-start' }}>
                      <Briefcase size={16} /> {exp.company}
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-muted/30">
          <div className="container mx-auto px-6">
            <SectionHeading subtitle="Mari berdiskusi tentang kolaborasi atau peluang karir.">
              Hubungi Saya
            </SectionHeading>

            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="space-y-8">
                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                      <Mail />
                    </div>
                    <div>
                      <h5 className="font-bold text-lg mb-1">Email</h5>
                      <a href={`mailto:${DATA.contact.email}`} className="text-muted-foreground hover:text-primary transition-colors">
                        {DATA.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                      <Phone />
                    </div>
                    <div>
                      <h5 className="font-bold text-lg mb-1">Telepon / WA</h5>
                      <a href={`https://wa.me/${DATA.contact.whatsapp}?text=Halo%20Nabil,%20saya%20ingin%20menghubungi%20Anda.`} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                        {DATA.contact.phone} (Chat via WhatsApp)
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                      <MapPin />
                    </div>
                    <div>
                      <h5 className="font-bold text-lg mb-1">Lokasi</h5>
                      <p className="text-muted-foreground leading-relaxed">
                        {DATA.contact.address}
                      </p>
                    </div>
                  </div>
                  
                  <div className="pt-6 border-t flex space-x-4">
                    <a href="https://www.linkedin.com/in/nabilfirman?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank" rel="noopener noreferrer" className="p-3 bg-card border rounded-xl hover:text-primary transition-colors"><Linkedin size={20} /></a>
                    <a href="https://www.instagram.com/nabilfrmn_/" target="_blank" rel="noopener noreferrer" className="p-3 bg-card border rounded-xl hover:text-primary transition-colors"><Instagram size={20} /></a>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="rounded-3xl overflow-hidden h-64 border grayscale hover:grayscale-0 transition-all duration-500 shadow-lg">
                  <iframe 
                    src={DATA.contact.mapsUrl}
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true}
                    loading="lazy" 
                    title="Lokasi Karanganyar"
                  />
                </div>
                
                <form className="bg-card border p-8 rounded-3xl space-y-4 shadow-sm">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Nama</label>
                      <input type="text" className="w-full bg-muted/50 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50 transition-all" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email</label>
                      <input type="email" className="w-full bg-muted/50 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50 transition-all" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Pesan</label>
                    <textarea rows={4} className="w-full bg-muted/50 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none" placeholder="Apa yang bisa saya bantu?" />
                  </div>
                  <button type="button" className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center">
                    Kirim Pesan <Send size={18} className="ml-2" />
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t text-center">
          <div className="container mx-auto px-6">
            <h3 className="text-2xl font-bold mb-4 tracking-tighter">NABIL FIRMAN</h3>
            <p className="text-muted-foreground mb-8">© {new Date().getFullYear()} Nabil Firman Nayaka. Semua Hak Dilindungi.</p>
            <div className="flex justify-center space-x-6">
              {navLinks.map(link => (
                <a key={link.name} href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </footer>

        {/* Floating Action Button for Scroll to Top */}
        {scrolled && (
          <motion.button 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 p-4 bg-primary text-primary-foreground rounded-full shadow-2xl z-50"
          >
            <ChevronRight size={24} className="-rotate-90" />
          </motion.button>
        )}
      </div>
    </div>
  )
}
