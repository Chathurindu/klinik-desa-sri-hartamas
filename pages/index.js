import { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Head>
        <title>Klinik Desa Sri Hartamas - Your Trusted Family Clinic in Kuala Lumpur</title>
        <meta name="description" content="Professional, affordable & caring medical services in Sri Hartamas. General consultation, health screening, vaccination. Open daily until 9 PM. Call 03-6201 2202" />
        <meta name="keywords" content="clinic Sri Hartamas, medical clinic Kuala Lumpur, family clinic, general practitioner, health screening, vaccination" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.ico" />
        
        {/* Open Graph / Social Media */}
        <meta property="og:title" content="Klinik Desa Sri Hartamas - Family Medical Clinic" />
        <meta property="og:description" content="Professional medical services in Sri Hartamas. Open daily until 9 PM." />
        <meta property="og:type" content="website" />
        
        {/* Local Business Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalClinic",
            "name": "Klinik Desa Sri Hartamas",
            "image": "/images/clinic-photo.svg",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "31 Jalan 23/70A Desa Sri Hartamas, Taman Sri Hartamas",
              "addressLocality": "Kuala Lumpur",
              "postalCode": "50480",
              "addressCountry": "MY"
            },
            "telephone": "03-6201 2202",
            "openingHours": "Mo-Su 09:00-21:00",
            "priceRange": "$$"
          })}
        </script>
      </Head>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg py-4' : 'bg-white/95 py-6 md:bg-transparent md:py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-medical-blue to-medical-teal rounded-xl flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-charcoal">Klinik Desa</h1>
                <p className="text-xs text-medical-teal font-medium">Sri Hartamas</p>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-charcoal hover:text-medical-blue transition-colors font-medium">Services</a>
              <a href="#about" className="text-charcoal hover:text-medical-blue transition-colors font-medium">About</a>
              <a href="#reviews" className="text-charcoal hover:text-medical-blue transition-colors font-medium">Reviews</a>
              <a href="#contact" className="text-charcoal hover:text-medical-blue transition-colors font-medium">Contact</a>
              <a href="tel:0362012202" className="btn-primary">
                Call Now
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-charcoal"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden mt-4 pb-4 space-y-3"
            >
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="block text-charcoal hover:text-medical-blue py-2">Services</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="block text-charcoal hover:text-medical-blue py-2">About</a>
              <a href="#reviews" onClick={() => setIsMenuOpen(false)} className="block text-charcoal hover:text-medical-blue py-2">Reviews</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="block text-charcoal hover:text-medical-blue py-2">Contact</a>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-teal-50">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-medical-blue/5 to-transparent rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1.2, 1, 1.2],
              rotate: [90, 0, 90],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-medical-teal/5 to-transparent rounded-full blur-3xl"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-block mb-6"
              >
                <span className="px-4 py-2 bg-medical-blue/10 text-medical-blue rounded-full text-sm font-semibold">
                  ⭐ Trusted by 5000+ Families
                </span>
              </motion.div>

              <h1 className="text-5xl md:text-6xl font-bold text-charcoal leading-tight mb-6">
                Your Trusted
                <span className="block text-medical-blue">Family Clinic</span>
                <span className="block text-3xl md:text-4xl font-normal text-gray-600 mt-2">
                  in Sri Hartamas
                </span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Professional, Affordable & Caring Medical Services. 
                Experience healthcare that puts you and your family first.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#appointment" className="btn-primary text-center">
                  📅 Book Appointment
                </a>
                <a href="tel:0362012202" className="btn-secondary text-center">
                  📞 Call Now
                </a>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-medical-blue mb-1">15+</div>
                  <div className="text-sm text-gray-600">Years Service</div>
                </div>
                <div className="text-center border-l border-r border-gray-200">
                  <div className="text-3xl font-bold text-medical-blue mb-1">5K+</div>
                  <div className="text-sm text-gray-600">Happy Patients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-medical-blue mb-1">4.8★</div>
                  <div className="text-sm text-gray-600">Rating</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative hidden md:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-medical-blue to-medical-teal rounded-3xl transform rotate-3 blur-xl opacity-20" />
                <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
                  <div className="w-full h-96 bg-gradient-to-br from-blue-100 to-teal-100 rounded-2xl overflow-hidden">
                      <div className="relative w-full h-96">
                        <Image src="/images/clinic-rotation.png" alt="Clinic rotation" fill style={{objectFit: 'cover'}} />
                      </div>
                    </div>
                  
                  {/* Floating Card 1 */}
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute -top-4 -right-4 bg-white p-4 rounded-xl shadow-lg"
                  >
                    <div className="text-2xl mb-1">🩺</div>
                    <div className="text-xs font-semibold text-charcoal">Expert Care</div>
                  </motion.div>

                  {/* Floating Card 2 */}
                  <motion.div 
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-lg"
                  >
                    <div className="text-2xl mb-1">⏰</div>
                    <div className="text-xs font-semibold text-charcoal">Open Daily</div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <ServicesSection />

      {/* Why Choose Us */}
      <WhyChooseSection />

      {/* Statistics */}
      <StatsSection />

      {/* Reviews */}
      <ReviewsSection />

      {/* FAQ */}
      <FAQSection />

      {/* Contact & Location */}
      <ContactSection />

      {/* Footer */}
      <footer className="bg-charcoal text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-xl mb-4">Klinik Desa Sri Hartamas</h3>
              <p className="text-gray-400 text-sm">
                Your trusted family clinic providing quality healthcare services since 2009.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="#services" className="block text-gray-400 hover:text-white text-sm">Services</a>
                <a href="#about" className="block text-gray-400 hover:text-white text-sm">About Us</a>
                <a href="#reviews" className="block text-gray-400 hover:text-white text-sm">Reviews</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>📞 03-6201 2202</p>
                <p>⏰ Open Daily</p>
                <p>🕐 9:00 AM - 9:00 PM</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Location</h4>
              <p className="text-sm text-gray-400">
                31 Jalan 23/70A<br/>
                Desa Sri Hartamas<br/>
                50480 Kuala Lumpur
              </p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm">
            <p>© 2026 Klinik Desa Sri Hartamas. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Mobile Sticky Call Button */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white shadow-2xl z-40">
        <a href="tel:0362012202" className="btn-primary w-full text-center block">
          📞 Call Now: 03-6201 2202
        </a>
      </div>
    </>
  );
}

// Services Section Component
function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          label="Our Services"
          title="Comprehensive Healthcare Services"
          description="From preventive care to treatment, we provide a full range of medical services for you and your family."
        />

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Service Card Component
function ServiceCard({ icon, title, description, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-100 hover:border-medical-blue/30 hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-charcoal mb-3 group-hover:text-medical-blue transition-colors">
        {title}
      </h3>
      <p className="text-gray-600 leading-relaxed">
        {description}
      </p>
      <div className="mt-4 text-medical-blue font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
        Learn more →
      </div>
    </motion.div>
  );
}

// Services Data
const services = [
  {
    icon: "🩺",
    title: "General Consultation",
    description: "Comprehensive health assessments and treatment for common illnesses and chronic conditions."
  },
  {
    icon: "🔬",
    title: "Health Screening",
    description: "Preventive health checks including blood tests, diabetes screening, and cholesterol monitoring."
  },
  {
    icon: "💉",
    title: "Vaccination Services",
    description: "Complete immunization services for children and adults, including travel vaccines."
  },
  {
    icon: "🏥",
    title: "Minor Procedures",
    description: "Wound care, suturing, abscess drainage, and other minor medical procedures."
  },
  {
    icon: "❤️",
    title: "Chronic Disease Management",
    description: "Ongoing care for diabetes, hypertension, and other chronic health conditions."
  },
  {
    icon: "📋",
    title: "Medical Certificates",
    description: "MC issuance for work, school, and insurance purposes with same-day service."
  }
];

// Why Choose Us Section
function WhyChooseSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          label="Why Choose Us"
          title="Healthcare You Can Trust"
          description="Experience the difference with our patient-centered approach to medical care."
        />

        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white rounded-3xl p-8 shadow-lg h-full">
              <div className="space-y-6">
                {reasons.map((reason, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-4"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-medical-blue to-medical-teal rounded-xl flex items-center justify-center text-white text-xl">
                      {reason.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-charcoal mb-1">{reason.title}</h3>
                      <p className="text-gray-600">{reason.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-medical-blue to-medical-teal rounded-3xl p-8 text-white h-full flex flex-col justify-center">
              <h3 className="text-3xl font-bold mb-6">Convenient Location in Sri Hartamas</h3>
              <p className="text-lg mb-6 text-white/90">
                Strategically located in the heart of Sri Hartamas, easily accessible from Mont Kiara, Bangsar, and surrounding areas.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">✓</div>
                  <span>Ample parking available</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">✓</div>
                  <span>Walking distance from cafes & shops</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">✓</div>
                  <span>Easy access via major roads</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const reasons = [
  {
    icon: "👨‍⚕️",
    title: "Experienced Doctors",
    description: "Our team of qualified physicians brings years of medical expertise and compassionate care."
  },
  {
    icon: "💰",
    title: "Affordable Fees",
    description: "Quality healthcare shouldn't break the bank. We offer competitive pricing for all services."
  },
  {
    icon: "🕐",
    title: "Extended Hours",
    description: "Open daily until 9 PM, including weekends and public holidays for your convenience."
  },
  {
    icon: "😊",
    title: "Friendly Service",
    description: "Our caring staff ensures every visit is comfortable and stress-free for all family members."
  },
  {
    icon: "🚪",
    title: "Walk-ins Welcome",
    description: "No appointment needed. We accept walk-in patients throughout our operating hours."
  }
];

// Statistics Section
function StatsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });
  const [counts, setCounts] = useState({
    patients: 0,
    years: 0,
    satisfaction: 0,
    daily: 0
  });

  useEffect(() => {
    if (inView) {
      const targets = { patients: 5000, years: 15, satisfaction: 98, daily: 50 };
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        setCounts({
          patients: Math.floor(targets.patients * progress),
          years: Math.floor(targets.years * progress),
          satisfaction: Math.floor(targets.satisfaction * progress),
          daily: Math.floor(targets.daily * progress)
        });

        if (currentStep === steps) clearInterval(timer);
      }, stepDuration);

      return () => clearInterval(timer);
    }
  }, [inView]);

  return (
    <section className="py-20 bg-gradient-to-r from-medical-blue to-medical-teal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid md:grid-cols-4 gap-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="text-5xl font-bold mb-2">{counts.patients.toLocaleString()}+</div>
            <div className="text-white/80">Patients Served</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="text-5xl font-bold mb-2">{counts.years}+</div>
            <div className="text-white/80">Years in Service</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="text-5xl font-bold mb-2">{counts.satisfaction}%</div>
            <div className="text-white/80">Patient Satisfaction</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="text-5xl font-bold mb-2">{counts.daily}+</div>
            <div className="text-white/80">Daily Consultations</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Reviews Section
function ReviewsSection() {
  const [currentReview, setCurrentReview] = useState(0);

  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          label="Patient Reviews"
          title="What Our Patients Say"
          description="Real experiences from families who trust us with their healthcare."
        />

        <div className="mt-16 max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <ReviewCard key={index} {...review} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ name, role, rating, comment, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow"
    >
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-medical-blue to-medical-teal rounded-full flex items-center justify-center text-white font-bold mr-4">
          {name[0]}
        </div>
        <div>
          <div className="font-bold text-charcoal">{name}</div>
          <div className="text-sm text-gray-500">{role}</div>
        </div>
      </div>
      <div className="flex mb-3">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < rating ? "text-yellow-400" : "text-gray-300"}>★</span>
        ))}
      </div>
      <p className="text-gray-600 leading-relaxed">{comment}</p>
    </motion.div>
  );
}

const reviews = [
  {
    name: "Sarah Tan",
    role: "Working Professional",
    rating: 5,
    comment: "Excellent service! The doctor was very attentive and the staff were friendly. Will definitely come back."
  },
  {
    name: "Ahmad Ibrahim",
    role: "Family Patient",
    rating: 5,
    comment: "Very convenient location and the clinic is always clean. Great for the whole family's healthcare needs."
  },
  {
    name: "Jessica Lee",
    role: "Expat Patient",
    rating: 5,
    comment: "As an expat, I appreciate the professional service and English-speaking doctors. Highly recommended!"
  }
];

// FAQ Section
function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          label="FAQs"
          title="Frequently Asked Questions"
          description="Quick answers to common questions about our clinic and services."
        />

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem 
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ question, answer, isOpen, onClick }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <button
        onClick={onClick}
        className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-charcoal">{question}</span>
        <span className={`transform transition-transform ${isOpen ? 'rotate-180' : ''}`}>
          ↓
        </span>
      </button>
      {isOpen && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 'auto' }}
          exit={{ height: 0 }}
          className="px-6 pb-4"
        >
          <p className="text-gray-600 leading-relaxed">{answer}</p>
        </motion.div>
      )}
    </div>
  );
}

const faqs = [
  {
    question: "Do you accept walk-in patients?",
    answer: "Yes! We welcome walk-in patients during our operating hours. While appointments help us manage wait times, we're always ready to serve patients who need immediate care."
  },
  {
    question: "What are your operating hours?",
    answer: "We're open daily from 9:00 AM to 9:00 PM, including weekends and most public holidays. This ensures you can access medical care when you need it most."
  },
  {
    question: "Do you accept insurance?",
    answer: "Yes, we accept most major insurance panels. Please bring your insurance card and we'll assist with the claims process. For specific panel inquiries, please call us."
  },
  {
    question: "Do you provide medical certificates?",
    answer: "Yes, we issue medical certificates for work, school, and insurance purposes. Same-day MC is available after consultation with our doctor."
  },
  {
    question: "Is parking available?",
    answer: "Yes, ample parking is available at our location in Sri Hartamas. The clinic is easily accessible with convenient parking options nearby."
  }
];

// Contact Section
function ContactSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          label="Contact Us"
          title="Visit Our Clinic"
          description="We're here to serve you. Visit us or get in touch today."
        />

        <div className="grid md:grid-cols-2 gap-12 mt-16">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            className="space-y-8"
          >
            <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-100">
              <h3 className="font-bold text-xl text-charcoal mb-4">Clinic Information</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="text-2xl">📍</div>
                  <div>
                    <div className="font-semibold text-charcoal">Address</div>
                    <div className="text-gray-600">
                      31 Jalan 23/70A Desa Sri Hartamas,<br/>
                      Taman Sri Hartamas,<br/>
                      50480 Kuala Lumpur
                    </div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="text-2xl">📞</div>
                  <div>
                    <div className="font-semibold text-charcoal">Phone</div>
                    <a href="tel:0362012202" className="text-medical-blue hover:underline">
                      03-6201 2202
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="text-2xl">⏰</div>
                  <div>
                    <div className="font-semibold text-charcoal">Operating Hours</div>
                    <div className="text-gray-600">
                      Monday - Sunday<br/>
                      9:00 AM - 9:00 PM
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div id="appointment" className="bg-gradient-to-br from-medical-blue to-medical-teal p-8 rounded-2xl text-white">
              <h3 className="font-bold text-2xl mb-4">Book an Appointment</h3>
              <p className="mb-6 text-white/90">
                Skip the wait and book your appointment in advance. Call us or visit during our operating hours.
              </p>
              <div className="space-y-3">
                <a href="tel:0362012202" className="block w-full bg-white text-medical-blue py-3 px-6 rounded-xl font-bold text-center hover:shadow-lg transition-shadow">
                  📞 Call to Book
                </a>
                <a href="https://wa.me/60362012202" target="_blank" rel="noopener noreferrer" className="block w-full bg-green-500 text-white py-3 px-6 rounded-xl font-bold text-center hover:shadow-lg transition-shadow">
                  💬 WhatsApp Us
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            className="h-[500px] rounded-2xl overflow-hidden shadow-xl"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.7!2d101.64!3d3.17!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM8KwMTAnMTIuMCJOIDEwMcKwMzgnMjQuMCJF!5e0!3m2!1sen!2smy!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Section Header Component
function SectionHeader({ label, title, description }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      className="text-center max-w-3xl mx-auto"
    >
      <div className="inline-block px-4 py-2 bg-medical-blue/10 text-medical-blue rounded-full text-sm font-semibold mb-4">
        {label}
      </div>
      <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
        {title}
      </h2>
      <p className="text-xl text-gray-600">
        {description}
      </p>
    </motion.div>
  );
}

// Floating WhatsApp Button
function FloatingWhatsApp() {
  return (
    <motion.a
      href="https://wa.me/60362012202"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring" }}
      className="fixed bottom-24 md:bottom-8 right-8 z-50 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white shadow-2xl hover:bg-green-600 transition-colors group"
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute inset-0 bg-green-400 rounded-full opacity-50"
      />
      <svg className="w-8 h-8 relative z-10" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
      </svg>
    </motion.a>
  );
}