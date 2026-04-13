'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
}

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1 } }
}

export default function Home() {
  const [sliderPos, setSliderPos] = useState(50)
  const [activeSlider, setActiveSlider] = useState(0)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [currentReview, setCurrentReview] = useState(0)
  const [manualClick, setManualClick] = useState(false)

  function goToReview(index: number) {
    setManualClick(true)
    setCurrentReview(index)
    setTimeout(() => setManualClick(false), 100)
  }

  const reviews = [
    { name: "Ashley M.", review: "Nancy is amazing! My nails have never looked better. The lounge is so clean and relaxing.", stars: 5 },
    { name: "Brianna T.", review: "Best nail salon in Holt by far. The gel manicure lasted 4 weeks without chipping!", stars: 5 },
    { name: "Jordan K.", review: "I love the nail art Nancy does. She's so creative and really listens to what you want.", stars: 5 },
    { name: "Kayla R.", review: "I've been coming here for 2 years and never left disappointed. Nancy is truly talented.", stars: 5 },
    { name: "Tiffany L.", review: "The lounge is so beautiful and relaxing. Best pedicure I've ever had, hands down.", stars: 5 },
    { name: "Monique S.", review: "Nancy did my wedding nails and they were absolutely perfect. Everyone complimented them!", stars: 5 },
    { name: "Destiny W.", review: "Clean, professional, and affordable. I won't go anywhere else for my nails.", stars: 5 },
    { name: "Rachel P.", review: "The dip powder set Nancy did lasted over 5 weeks. Incredible quality and service.", stars: 5 },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message })
    })
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-white text-zinc-800" style={{ fontFamily: 'var(--font-lato)' }}>

      {/* Navbar */}
      <nav className="sticky top-0 bg-white z-50 border-b border-pink-100 shadow-sm">
        <div className="flex justify-between items-center px-8 py-5 max-w-6xl mx-auto">
          <h1 style={{ fontFamily: 'var(--font-playfair)' }} className="text-2xl font-bold text-pink-500 italic">
            Nancy's Nails Lounge
          </h1>
          <div className="hidden md:flex gap-8 text-sm text-zinc-500 tracking-widest uppercase">
            <a href="#services" className="hover:text-pink-500 transition">Services</a>
            <a href="#gallery" className="hover:text-pink-500 transition">Gallery</a>
            <a href="#about" className="hover:text-pink-500 transition">About</a>
            <a href="#contact" className="hover:text-pink-500 transition">Book Now</a>
          </div>
          <button
            className="md:hidden text-zinc-400 hover:text-pink-500 text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden flex flex-col px-8 pb-6 gap-4 text-sm text-zinc-500 uppercase tracking-widest">
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Book Now</a>
          </div>
        )}
      </nav>

      {/* Hero */}
      <motion.section
        className="relative flex flex-col items-center justify-center text-center py-40 px-4 overflow-hidden min-h-[90vh]"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <img src="/interior2.jpg" alt="Salon interior" className="absolute inset-0 w-full h-full object-cover blur-sm scale-105" />
        <div className="absolute inset-0 bg-white/60" />
        <div className="relative z-10">
          <motion.p
            className="text-pink-400 tracking-widest text-xs mb-6 uppercase"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            Holt, Michigan
          </motion.p>
          <motion.h2
            style={{ fontFamily: 'var(--font-playfair)' }}
            className="text-7xl font-bold mb-6 text-zinc-800 italic leading-tight"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            Beauty Starts<br />At Your Fingertips.
          </motion.h2>
          <motion.p
            className="text-zinc-500 text-lg mb-10 max-w-md mx-auto font-light tracking-wide"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            Luxury nail care in a relaxing, modern lounge. Walk-ins welcome, appointments preferred.
          </motion.p>
          <motion.a
            href="#contact"
            className="bg-pink-500 text-white font-bold px-10 py-4 rounded-full hover:bg-pink-400 transition tracking-widest uppercase text-sm"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            Book Appointment
          </motion.a>
          <motion.p
            style={{ fontFamily: 'var(--font-playfair)' }}
            className="mt-6 text-zinc-800 text-sm font-bold tracking-wide"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            Tue - Sat: 9am - 7pm &nbsp;&nbsp;|&nbsp;&nbsp; (517) 555-0199 &nbsp;&nbsp;|&nbsp;&nbsp; Holt, Michigan
          </motion.p>
        </div>
      </motion.section>

      {/* Services */}
      <motion.section
        id="services"
        className="px-8 py-24 bg-pink-50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <p className="text-pink-400 tracking-widest text-xs text-center uppercase mb-3">What We Offer</p>
        <h3 style={{ fontFamily: 'var(--font-playfair)' }} className="text-4xl font-bold text-center mb-16 italic">Our Services</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {[
            { name: "Classic Manicure", price: "$25" },
            { name: "Gel Manicure", price: "$40" },
            { name: "Classic Pedicure", price: "$35" },
            { name: "Gel Pedicure", price: "$50" },
            { name: "Nail Art", price: "$15+" },
            { name: "Full Set Acrylics", price: "$55" },
            { name: "Acrylic Fill", price: "$35" },
            { name: "Dip Powder", price: "$45" },
            { name: "French Manicure", price: "$35" },
            { name: "Paraffin Treatment", price: "$20" },
            { name: "Nail Repair", price: "$10+" },
            { name: "Polish Change", price: "$15" },
          ].map((service) => (
            <div key={service.name} className="bg-white border border-pink-100 px-5 py-4 rounded-xl hover:shadow-md transition flex justify-between items-center">
              <h4 style={{ fontFamily: 'var(--font-playfair)' }} className="font-bold text-sm">{service.name}</h4>
              <span className="text-pink-500 font-bold text-sm ml-2 whitespace-nowrap">{service.price}</span>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Nail Gallery */}
      <motion.section
        id="gallery"
        className="px-8 py-24 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <p className="text-pink-400 tracking-widest text-xs text-center uppercase mb-3">Portfolio</p>
        <h3 style={{ fontFamily: 'var(--font-playfair)' }} className="text-4xl font-bold text-center mb-4 italic">Our Work</h3>
        <p className="text-zinc-400 text-center mb-16 font-light">A look at some of our favorite designs</p>
        <div className="grid grid-cols-3 md:grid-cols-5 gap-3 max-w-5xl mx-auto">
          {['/nail1.jpg', '/nail2.jpg', '/nail3.jpg', '/nail4.jpg', '/nail5.jpg', '/nail6.jpg', '/nail7.jpg', '/nail8.jpg', '/nail9.jpg'].map((src) => (
            <div key={src} className="rounded-xl overflow-hidden aspect-square shadow-sm">
              <img src={src} alt="Nail design" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
            </div>
          ))}
        </div>
      </motion.section>

      {/* Before & After */}
      <motion.section
        className="px-8 py-24 bg-pink-50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <p className="text-pink-400 tracking-widest text-xs text-center uppercase mb-3">Transformations</p>
        <h3 style={{ fontFamily: 'var(--font-playfair)' }} className="text-4xl font-bold text-center mb-4 italic">Before & After</h3>
        <p className="text-zinc-400 text-center mb-12 font-light">Drag the slider to see the transformation</p>

        <div className="flex flex-col md:flex-row gap-8 max-w-4xl mx-auto justify-center">
          {[
            { before: '/before1.jpg', after: '/after1.jpg' },
            { before: '/before2.jpg', after: '/after2.jpg' },
          ].map((pair, idx) => (
            <div
              key={idx}
              className="relative w-full md:w-96 h-80 rounded-2xl overflow-hidden cursor-col-resize shadow-md select-none"
              onMouseMove={(e) => {
                if (activeSlider !== idx) return
                const rect = e.currentTarget.getBoundingClientRect()
                const x = ((e.clientX - rect.left) / rect.width) * 100
                setSliderPos(Math.min(Math.max(x, 0), 100))
              }}
              onMouseDown={() => setActiveSlider(idx)}
              onMouseUp={() => setActiveSlider(-1)}
              onMouseLeave={() => setActiveSlider(-1)}
            >
              <img src={pair.after} alt="After" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 overflow-hidden" style={{ width: `${sliderPos}%` }}>
                <img src={pair.before} alt="Before" className="absolute inset-0 w-full h-full object-cover" style={{ width: `${10000 / sliderPos}%`, maxWidth: 'none' }} />
              </div>
              <div className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg" style={{ left: `${sliderPos}%` }}>
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center text-pink-500 font-bold text-xs">
                  &#8596;
                </div>
              </div>
              <div className="absolute top-3 left-3 bg-black/50 text-white text-xs px-2 py-1 rounded-full tracking-widest">BEFORE</div>
              <div className="absolute top-3 right-3 bg-pink-500 text-white text-xs px-2 py-1 rounded-full tracking-widest">AFTER</div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Interior Gallery */}
      <motion.section
        className="px-8 py-24 bg-pink-50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <p className="text-pink-400 tracking-widest text-xs text-center uppercase mb-3">Our Space</p>
        <h3 style={{ fontFamily: 'var(--font-playfair)' }} className="text-4xl font-bold text-center mb-4 italic">Inside The Lounge</h3>
        <p className="text-zinc-400 text-center mb-16 font-light">A clean, relaxing space designed just for you</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {['/interior1.jpg', '/interior2.jpg', '/interior3.jpg'].map((src) => (
            <div key={src} className="rounded-2xl overflow-hidden h-72 shadow-sm">
              <img src={src} alt="Salon interior" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
            </div>
          ))}
        </div>
      </motion.section>

      {/* About */}
      <motion.section
        id="about"
        className="px-8 py-24 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="flex flex-col md:flex-row gap-16 items-center max-w-5xl mx-auto">
          <div className="w-64 h-64 rounded-2xl overflow-hidden flex-shrink-0 shadow-md">
            <img src="/interior1.jpg" alt="Nancy's Nails Lounge" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-pink-400 tracking-widest text-xs mb-3 uppercase">Your Nail Artist</p>
            <h3 style={{ fontFamily: 'var(--font-playfair)' }} className="text-5xl font-bold mb-6 italic">Hey, I'm Nancy.</h3>
            <p className="text-zinc-500 leading-relaxed mb-4 font-light">
              With over 10 years of experience in nail care, I'm dedicated to making every client feel pampered and beautiful.
              From classic manicures to intricate nail art — I bring your vision to life.
            </p>
            <p className="text-zinc-500 leading-relaxed font-light">
              Based in Holt, Michigan, Nancy's Nails Lounge is your go-to spot for a relaxing, high-quality nail experience.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Testimonials */}
      <motion.section
        className="px-8 py-24 bg-pink-50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <p className="text-pink-400 tracking-widest text-xs text-center uppercase mb-3">Reviews</p>
        <h3 style={{ fontFamily: 'var(--font-playfair)' }} className="text-4xl font-bold text-center mb-16 italic">What Clients Are Saying</h3>
        <div className="max-w-2xl mx-auto text-center relative h-48">
          {reviews.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: i === currentReview ? 1 : 0 }}
              transition={{ duration: manualClick ? 0 : 1 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-4"
            >
              <div className="text-pink-400 text-lg tracking-widest">{'★'.repeat(t.stars)}</div>
              <p className="text-zinc-500 text-lg italic font-light leading-relaxed">"{t.review}"</p>
              <p style={{ fontFamily: 'var(--font-playfair)' }} className="text-zinc-800 font-bold text-sm">— {t.name}</p>
            </motion.div>
          ))}
        </div>
        <div className="flex justify-center items-center gap-6 mt-8">
          <button
            onClick={() => goToReview((currentReview - 1 + reviews.length) % reviews.length)}
            className="w-10 h-10 rounded-full border border-pink-300 text-pink-500 hover:bg-pink-500 hover:text-white transition flex items-center justify-center text-lg"
          >
            &#8592;
          </button>
          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => goToReview(i)}
                className={`w-2 h-2 rounded-full transition ${i === currentReview ? 'bg-pink-500' : 'bg-pink-200'}`}
              />
            ))}
          </div>
          <button
            onClick={() => goToReview((currentReview + 1) % reviews.length)}
            className="w-10 h-10 rounded-full border border-pink-300 text-pink-500 hover:bg-pink-500 hover:text-white transition flex items-center justify-center text-lg"
          >
            &#8594;
          </button>
        </div>
      </motion.section>

      {/* Contact */}
      <motion.section
        id="contact"
        className="px-8 py-24 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <p className="text-pink-400 tracking-widest text-xs text-center uppercase mb-3">Get In Touch</p>
        <h3 style={{ fontFamily: 'var(--font-playfair)' }} className="text-4xl font-bold text-center mb-16 italic">Book an Appointment</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-5xl mx-auto">
          <div className="flex flex-col gap-6 text-zinc-500 font-light">
            <div>
              <p className="text-xs tracking-widest uppercase text-pink-400 mb-1">Location</p>
              <p>Holt, Michigan</p>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-pink-400 mb-1">Phone</p>
              <p>(517) 555-0199</p>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-pink-400 mb-1">Hours</p>
              <p>Tuesday - Saturday: 9am - 7pm</p>
              <p>Sunday - Monday: Closed</p>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-pink-200 px-4 py-3 rounded-lg text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-pink-400 font-light"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-pink-200 px-4 py-3 rounded-lg text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-pink-400 font-light"
              required
            />
            <textarea
              placeholder="What service are you interested in?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="border border-pink-200 px-4 py-3 rounded-lg text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-pink-400 h-32 font-light"
              required
            />
            <button
              type="submit"
              className="bg-pink-500 text-white font-bold py-4 rounded-full hover:bg-pink-400 transition tracking-widest uppercase text-sm"
            >
              {submitted ? 'Request Sent!' : 'Book Appointment'}
            </button>
          </form>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-zinc-800 text-white py-12 px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 style={{ fontFamily: 'var(--font-playfair)' }} className="text-xl font-bold italic text-pink-400 mb-4">Nancy's Nails Lounge</h4>
            <p className="text-zinc-400 text-sm font-light leading-relaxed">Luxury nail care in a relaxing, modern lounge. Your beauty is our passion.</p>
          </div>
          <div>
            <p className="text-xs tracking-widest uppercase text-pink-400 mb-4">Quick Links</p>
            <div className="flex flex-col gap-2 text-zinc-400 text-sm font-light">
              <a href="#services" className="hover:text-white transition">Services</a>
              <a href="#gallery" className="hover:text-white transition">Gallery</a>
              <a href="#about" className="hover:text-white transition">About</a>
              <a href="#contact" className="hover:text-white transition">Book Now</a>
            </div>
          </div>
          <div>
            <p className="text-xs tracking-widest uppercase text-pink-400 mb-4">Contact</p>
            <div className="flex flex-col gap-2 text-zinc-400 text-sm font-light">
              <p>Holt, Michigan</p>
              <p>(517) 555-0199</p>
              <p>Tue - Sat: 9am - 7pm</p>
            </div>
          </div>
        </div>
        <div className="text-center mt-12 text-zinc-600 text-xs tracking-widest">
          © 2024 Nancy's Nails Lounge. All rights reserved.
        </div>
      </footer>

    </main>
  )
}
