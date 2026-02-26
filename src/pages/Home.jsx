import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../seo';
import launchOrbit from '../assets/launch-orbit.svg';
import AnimatedLogo from '../components/AnimatedLogo';

const sectionMotion = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

export default function Home() {
  const clients = ['TechCorp', 'InnovateLabs', 'CloudSync', 'DataFlow', 'SecureNet', 'ScaleUp'];

  const services = [
    { icon: 'WEB', title: 'Web Development', desc: 'Full-stack web apps with modern tech stack.' },
    { icon: 'APP', title: 'Mobile Development', desc: 'Native and cross-platform mobile solutions.' },
    { icon: 'UX', title: 'UI/UX Design', desc: 'Beautiful, user-centered design.' },
    { icon: 'API', title: 'Backend Development', desc: 'Scalable APIs and server systems.' },
    { icon: 'SEC', title: 'Security & Compliance', desc: 'Enterprise-grade security implementation.' },
    { icon: 'CLOUD', title: 'Cloud & DevOps', desc: 'Infrastructure and deployment solutions.' },
  ];

  const testimonials = [
    { quote: 'Exceptional work. Landmine Soft delivered on time and beyond expectations.', author: 'Sarah Chen', role: 'CTO, TechFlow Inc.' },
    { quote: 'Professional, reliable, and innovative. Highly recommended!', author: 'Michael Rodriguez', role: 'Founder, StartupXYZ' },
    { quote: 'They truly understand business needs and deliver solutions that matter.', author: 'Emily Watson', role: 'Product Manager, MobileFirst' },
  ];

  return (
    <div className="text-slate-200">
      <SEO title="Home" description="Landmine Soft is a professional software development company delivering enterprise-grade solutions." />

      <section className="relative overflow-hidden bg-[#111827] py-28 px-4">
        <div className="hero-mesh" />
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-blob hero-blob-3" />
        <div className="hero-radial-glow" />
        <div className="light-beam" />

        <motion.div
          className="max-w-6xl mx-auto relative z-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <motion.div variants={sectionMotion} className="inline-flex items-center rounded-full border border-amber-400/30 bg-[#111827]/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300 shadow-sm">
                Built for high-growth teams
              </motion.div>
              <motion.h1 variants={sectionMotion} className="text-5xl md:text-7xl font-bold tracking-tight leading-tight text-white">
                Enterprise-Grade{' '}
                <span className="bg-gradient-to-r from-amber-300 to-yellow-500 bg-clip-text text-transparent">
                  Software Solutions
                </span>
              </motion.h1>
              <motion.p variants={sectionMotion} className="text-xl text-slate-400">
                We partner with companies to deliver scalable, secure, and innovative software that drives business transformation.
              </motion.p>
              <motion.div variants={sectionMotion} className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary-premium font-semibold py-3 px-8 rounded-full">
                  Start Your Project
                </Link>
                <Link to="/services" className="btn-secondary-premium font-semibold py-3 px-8 rounded-full">
                  Explore Services
                </Link>
              </motion.div>
            </div>

            <motion.div variants={sectionMotion} className="relative panel-illusion rounded-3xl p-6 aspect-square flex items-center justify-center animate-float zoom-media overflow-hidden">
              <AnimatedLogo />
            </motion.div>
          </div>
        </motion.div>
      </section>

      <motion.section
        className="py-12 px-4 bg-gradient-to-b from-[#111827] to-[#0f172a]"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.p variants={sectionMotion} className="text-center text-slate-400 font-semibold mb-8">Trusted by leading companies</motion.p>
          <motion.div variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {clients.map((client, i) => (
              <motion.div
                key={i}
                variants={sectionMotion}
                whileHover={{ y: -6, scale: 1.02 }}
                className="card-glass-premium p-4 rounded-2xl text-center"
              >
                <p className="font-semibold text-slate-200">{client}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="py-20 px-4 max-w-6xl mx-auto bg-[#111827]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div variants={sectionMotion}>
            <h2 className="text-4xl font-bold mb-6 text-white">Who We Are</h2>
            <p className="text-lg text-slate-400 mb-4">Landmine Soft is a forward-thinking software development company specializing in scalable, secure, and innovative digital solutions.</p>
            <p className="text-lg text-slate-400">With 50+ team members and 150+ successful projects, we partner with startups and enterprises to transform ideas into reality.</p>
          </motion.div>
          <motion.div variants={staggerContainer} className="grid grid-cols-2 gap-4">
            <motion.div variants={sectionMotion} whileHover={{ y: -8 }} className="card-glass-premium p-6 rounded-2xl"><p className="text-4xl font-bold text-amber-300">150+</p><p className="text-slate-400 mt-2">Projects</p></motion.div>
            <motion.div variants={sectionMotion} whileHover={{ y: -8 }} className="card-glass-premium p-6 rounded-2xl"><p className="text-4xl font-bold text-amber-300">50+</p><p className="text-slate-400 mt-2">Team Members</p></motion.div>
            <motion.div variants={sectionMotion} whileHover={{ y: -8 }} className="card-glass-premium p-6 rounded-2xl"><p className="text-4xl font-bold text-yellow-400">12+</p><p className="text-slate-400 mt-2">Years</p></motion.div>
            <motion.div variants={sectionMotion} whileHover={{ y: -8 }} className="card-glass-premium p-6 rounded-2xl"><p className="text-4xl font-bold text-amber-400">98%</p><p className="text-slate-400 mt-2">Retention</p></motion.div>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="py-20 px-4 bg-gradient-to-b from-[#111827] to-[#0f172a]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2 variants={sectionMotion} className="text-4xl font-bold text-center mb-16 text-white">Our Services</motion.h2>
          <motion.div variants={staggerContainer} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={i}
                variants={sectionMotion}
                whileHover={{ y: -10, scale: 1.01 }}
                className="card-glass-premium rounded-2xl p-8 group"
              >
                <div className="text-sm font-bold tracking-widest text-amber-300 mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-amber-300 transition">{service.title}</h3>
                <p className="text-slate-400">{service.desc}</p>
              </motion.div>
            ))}
          </motion.div>
          <motion.div variants={sectionMotion} className="text-center mt-12">
            <Link to="/services" className="btn-primary-premium font-semibold py-3 px-8 rounded-full inline-flex items-center gap-2">
              View All Services
              <span className="cta-arrow">&rarr;</span>
            </Link>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="py-20 px-4 max-w-6xl mx-auto bg-[#111827]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <motion.h2 variants={sectionMotion} className="text-4xl font-bold text-center mb-16 text-white">Why Choose Landmine Soft?</motion.h2>
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div variants={staggerContainer} className="space-y-8">
            <motion.div variants={sectionMotion} className="flex gap-4"><div className="text-2xl text-amber-300">+</div><div><h3 className="text-xl font-bold mb-2 text-white">Proven Track Record</h3><p className="text-slate-400">150+ successful projects delivered to startups, SMBs, and enterprises.</p></div></motion.div>
            <motion.div variants={sectionMotion} className="flex gap-4"><div className="text-2xl text-amber-300">+</div><div><h3 className="text-xl font-bold mb-2 text-white">Expert Team</h3><p className="text-slate-400">Engineers and designers with expertise in cutting-edge technologies.</p></div></motion.div>
            <motion.div variants={sectionMotion} className="flex gap-4"><div className="text-2xl text-amber-300">+</div><div><h3 className="text-xl font-bold mb-2 text-white">Agile & Flexible</h3><p className="text-slate-400">Adaptive methodologies that scale with your needs.</p></div></motion.div>
            <motion.div variants={sectionMotion} className="flex gap-4"><div className="text-2xl text-amber-300">+</div><div><h3 className="text-xl font-bold mb-2 text-white">Transparent Communication</h3><p className="text-slate-400">Regular updates and honest feedback throughout the project.</p></div></motion.div>
          </motion.div>
          <motion.div variants={staggerContainer} className="space-y-8">
            <motion.div variants={sectionMotion} className="flex gap-4"><div className="text-2xl text-amber-300">+</div><div><h3 className="text-xl font-bold mb-2 text-white">Security First</h3><p className="text-slate-400">Enterprise-grade security and compliance built into every solution.</p></div></motion.div>
            <motion.div variants={sectionMotion} className="flex gap-4"><div className="text-2xl text-amber-300">+</div><div><h3 className="text-xl font-bold mb-2 text-white">Post-Launch Support</h3><p className="text-slate-400">Ongoing maintenance and optimization for peak performance.</p></div></motion.div>
            <motion.div variants={sectionMotion} className="flex gap-4"><div className="text-2xl text-amber-300">+</div><div><h3 className="text-xl font-bold mb-2 text-white">Innovation Driven</h3><p className="text-slate-400">We stay ahead of technology trends to bring the latest solutions.</p></div></motion.div>
            <motion.div variants={sectionMotion} className="flex gap-4"><div className="text-2xl text-amber-300">+</div><div><h3 className="text-xl font-bold mb-2 text-white">Value for Money</h3><p className="text-slate-400">Competitive pricing without compromising quality.</p></div></motion.div>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="py-20 px-4 bg-gradient-to-b from-[#111827] to-[#0f172a]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2 variants={sectionMotion} className="text-4xl font-bold text-center mb-16 text-white">What Our Clients Say</motion.h2>
          <motion.div variants={staggerContainer} className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                variants={sectionMotion}
                whileHover={{ y: -10, scale: 1.01 }}
                className="card-glass-premium rounded-2xl p-8"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="text-amber-400">*</span>
                  ))}
                </div>
                <p className="text-slate-400 mb-6 italic">"{testimonial.quote}"</p>
                <div>
                  <p className="font-bold text-white">{testimonial.author}</p>
                  <p className="text-sm text-slate-400">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="py-24 px-4 bg-[#111827] relative overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <div className="hero-blob hero-blob-2 opacity-50" />
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <motion.div variants={sectionMotion} className="mx-auto w-full max-w-lg card-glass-premium p-3 rounded-2xl zoom-media">
            <img
              src={launchOrbit}
              alt="Product launch trajectory visualization"
              className="w-full h-auto rounded-xl image-premium"
              loading="lazy"
            />
          </motion.div>
          <motion.h2 variants={sectionMotion} className="text-4xl md:text-5xl font-bold text-white">
            Ready to Transform Your <span className="bg-gradient-to-r from-amber-300 to-yellow-500 bg-clip-text text-transparent">Business?</span>
          </motion.h2>
          <motion.p variants={sectionMotion} className="text-xl text-slate-400">Let's discuss how we can help you build the software that drives your success.</motion.p>
          <motion.div variants={sectionMotion} className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="btn-primary-premium font-semibold py-3 px-8 rounded-full inline-flex items-center gap-2">
              Start a Conversation
              <span className="cta-arrow">&rarr;</span>
            </Link>
            <Link to="/careers" className="btn-secondary-premium font-semibold py-3 px-8 rounded-full">
              Join Our Team
            </Link>
          </motion.div>
          <motion.div variants={sectionMotion} className="flex items-center justify-center gap-6 text-xs uppercase tracking-[0.12em] text-slate-400 pt-2">
            <span>Trusted Delivery</span>
            <span>Enterprise Security</span>
            <span>Global Support</span>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}


