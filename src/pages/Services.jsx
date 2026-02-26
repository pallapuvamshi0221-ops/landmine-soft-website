import React from 'react';
import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    {
      id: 1,
      icon: '🌐',
      title: 'Web Development',
      description: 'Full-stack web applications using modern frameworks and technologies.',
      features: ['React, Vue, Node.js', 'Responsive Design', 'API Development', 'Database Design'],
    },
    {
      id: 2,
      icon: '📱',
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile solutions for iOS and Android.',
      features: ['React Native', 'Swift & Kotlin', 'Cross-Platform', 'Performance Optimized'],
    },
    {
      id: 3,
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Beautiful, user-centered design that drives engagement and conversion.',
      features: ['User Research', 'Wireframing & Prototyping', 'Visual Design', 'Usability Testing'],
    },
    {
      id: 4,
      icon: '⚙️',
      title: 'Backend Development',
      description: 'Scalable, secure backend systems and APIs for enterprise applications.',
      features: ['Node.js, Python, Java', 'Microservices', 'Database Optimization', 'Security'],
    },
    {
      id: 5,
      icon: '🔒',
      title: 'Security & Compliance',
      description: 'Enterprise-grade security implementation and regulatory compliance.',
      features: ['Penetration Testing', 'GDPR Compliance', 'Encryption', 'Audit Trails'],
    },
    {
      id: 6,
      icon: '☁️',
      title: 'Cloud & DevOps',
      description: 'Infrastructure, deployment, and CI/CD pipeline solutions.',
      features: ['AWS, Azure, GCP', 'Docker & Kubernetes', 'Monitoring', 'Auto-Scaling'],
    },
    {
      id: 7,
      icon: '🧪',
      title: 'Quality Assurance',
      description: 'Comprehensive testing to ensure reliability and performance.',
      features: ['Automated Testing', 'Manual Testing', 'Performance Testing', 'Bug Tracking'],
    },
    {
      id: 8,
      icon: '📊',
      title: 'Data & Analytics',
      description: 'Data solutions and analytics dashboards for data-driven decisions.',
      features: ['Business Intelligence', 'Data Visualization', 'Machine Learning', 'Real-time Analytics'],
    },
  ];

  const process = [
    { step: '1', title: 'Discovery', desc: 'Understand your goals, requirements, and challenges.' },
    { step: '2', title: 'Design', desc: 'Create detailed designs and technical specifications.' },
    { step: '3', title: 'Development', desc: 'Build your solution using best practices and standards.' },
    { step: '4', title: 'Testing', desc: 'Comprehensive testing for quality and security.' },
    { step: '5', title: 'Deployment', desc: 'Launch your solution with minimal downtime.' },
    { step: '6', title: 'Support', desc: 'Ongoing maintenance and continuous improvement.' },
  ];

  const techStack = [
    {
      category: 'Frontend',
      tech: ['React', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Next.js']
    },
    {
      category: 'Backend',
      tech: ['Node.js', 'Python', 'Java', 'PostgreSQL', 'MongoDB']
    },
    {
      category: 'Cloud & DevOps',
      tech: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'GitLab CI/CD']
    },
    {
      category: 'Mobile',
      tech: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase']
    },
  ];

  return (
    <div className="bg-white text-gray-900">
      {/* ========== HERO ========== */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-blue-100">Comprehensive software solutions tailored to your business needs.</p>
        </div>
      </section>

      {/* ========== SERVICES GRID ========== */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <div key={service.id} className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg border border-gray-200 transition">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-1xl font-bold mb-2 group-hover:text-blue-600 transition">{service.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="text-xs text-gray-700 flex items-start">
                      <span className="mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== DEVELOPMENT PROCESS ========== */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Our Development Process</h2>
          <div className="grid md:grid-cols-6 gap-4">
            {process.map((p, i) => (
              <div key={i} className="text-center">
                <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {p.step}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{p.title}</h3>
                <p className="text-gray-600 text-sm">{p.desc}</p>
                {i < process.length - 1 && (
                  <div className="hidden md:block absolute right-0 top-8 text-gray-400 text-2xl -mr-8">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== TECHNOLOGY STACK ========== */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Technology Stack</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {techStack.map((stack, i) => (
              <div key={i} className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-lg border border-blue-200">
                <h3 className="text-xl font-bold mb-6 text-gray-900">{stack.category}</h3>
                <div className="flex flex-wrap gap-3">
                  {stack.tech.map((tech, j) => (
                    <span key={j} className="bg-white text-blue-600 px-4 py-2 rounded-full text-sm font-semibold border border-blue-200">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== WHY CHOOSE US ========== */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Why Our Services Stand Out</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-3">Custom Solutions</h3>
              <p className="text-gray-600">We tailor every solution to your specific business needs and goals, not one-size-fits-all.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-3">Scalability</h3>
              <p className="text-gray-600">Built for growth. Our solutions scale with your business as it evolves and expands.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="text-4xl mb-4">🔐</div>
              <h3 className="text-xl font-bold mb-3">Security First</h3>
              <p className="text-gray-600">Enterprise-grade security protocols ensure your data and users are always protected.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">Ready to Discuss Your Project?</h2>
          <p className="text-xl text-blue-100">Let's explore how our services can drive your business forward.</p>
          <div className="flex gap-4 justify-center">
            <Link to="/contact" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition inline-block">
              Start Your Project
            </Link>
            <Link to="/careers" className="border border-white text-white hover:bg-white hover:text-blue-600 font-semibold py-3 px-8 rounded-lg transition inline-block">
              Join Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
