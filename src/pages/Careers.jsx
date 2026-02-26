import React from 'react';
import { Link } from 'react-router-dom';

export default function Careers() {
  const values = [
    { icon: '📚', title: 'Continuous Learning', desc: 'We invest in your growth with training, conferences, and skill development.' },
    { icon: '🤝', title: 'Collaboration', desc: 'Work with talented teams in a collaborative, supportive environment.' },
    { icon: '💡', title: 'Innovation', desc: 'Drive innovation and work with cutting-edge technologies daily.' },
    { icon: '⏰', title: 'Work-Life Balance', desc: 'We believe in flexible hours and respect your personal time.' },
    { icon: '💰', title: 'Competitive Compensation', desc: 'Market-competitive salaries, bonuses, and equity programs.' },
    { icon: '🎯', title: 'Ownership', desc: 'Have real impact and ownership of the projects you work on.' },
  ];

  const jobs = [
    {
      title: 'Senior Full-Stack Developer',
      level: 'Senior',
      location: 'San Francisco, CA',
      type: 'Full-time',
      desc: 'Lead development of our core platform. 5+ years experience with React, Node.js, and cloud infrastructure.',
    },
    {
      title: 'Frontend Developer (React)',
      level: 'Mid-Level',
      location: 'Remote',
      type: 'Full-time',
      desc: 'Build beautiful, responsive UIs. 3+ years React experience, strong CSS skills, component library expertise.',
    },
    {
      title: 'Backend Engineer (Node.js)',
      level: 'Mid-Level',
      location: 'San Francisco, CA',
      type: 'Full-time',
      desc: 'Design and build scalable APIs. Expertise with Node.js, databases, microservices architecture.',
    },
    {
      title: 'UI/UX Designer',
      level: 'Mid-Level',
      location: 'Remote',
      type: 'Full-time',
      desc: 'Design user experiences for our products. Figma expert, user research experience, accessibility knowledge.',
    },
    {
      title: 'DevOps Engineer',
      level: 'Mid-Level',
      location: 'Remote',
      type: 'Full-time',
      desc: 'Manage infrastructure and deployments. AWS/Azure expertise, Docker, Kubernetes, CI/CD pipelines.',
    },
    {
      title: 'QA Automation Engineer',
      level: 'Junior',
      location: 'San Francisco, CA',
      type: 'Full-time',
      desc: 'Ensure product quality. Experience with test automation frameworks, manual testing, bug tracking.',
    },
  ];

  const benefits = [
    { icon: '🏥', title: 'Health Insurance', desc: 'Comprehensive health, dental, and vision coverage for you and family.' },
    { icon: '🏠', title: 'Home Office Setup', desc: '$1,500 annual budget for home office equipment and technology.' },
    { icon: '📖', title: 'Professional Development', desc: 'Training budget, conference attendance, and skill development courses.' },
    { icon: '⏰', title: 'Flexible Hours', desc: 'Flexible work hours to maintain a healthy work-life balance.' },
    { icon: '🌍', title: 'Remote Work', desc: 'Work from anywhere. We believe in location flexibility.' },
    { icon: '🏖️', title: 'Generous PTO', desc: '20+ days of paid time off, unlimited sick days, and sabbaticals.' },
    { icon: '📈', title: 'Equity Program', desc: 'Own a piece of the company with our employee stock option plan.' },
    { icon: '🎉', title: 'Team Events', desc: 'Regular team outings, company retreats, and networking events.' },
  ];

  return (
    <div className="bg-white text-gray-900">
      {/* ========== HERO ========== */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Join Our Team</h1>
          <p className="text-xl text-blue-100">Build amazing products with talented people. We're hiring!</p>
        </div>
      </section>

      {/* ========== WHY CHOOSE US ========== */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Why Work With Us?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <div key={i} className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== COMPANY CULTURE ========== */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Our Culture</h2>
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-3 text-blue-600">Learning-Driven</h3>
                <p className="text-gray-600">We promote continuous learning and growth. Every team member has access to training resources, mentorship, and conference attendance budgets.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3 text-blue-600">Collaborative</h3>
                <p className="text-gray-600">We work as one team towards shared goals. Office and remote workers collaborate seamlessly with modern tools and regular sync-ups.</p>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-3 text-blue-600">Diverse & Inclusive</h3>
                <p className="text-gray-600">We celebrate diversity and believe diverse teams build better products. Everyone's perspective matters here.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3 text-blue-600">Work-Life Balance</h3>
                <p className="text-gray-600">We don't do crunch culture. We respect personal time and believe burnt-out employees aren't productive employees.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== OPEN POSITIONS ========== */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Open Positions</h2>
          <div className="space-y-6">
            {jobs.map((job, i) => (
              <div key={i} className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{job.title}</h3>
                    <div className="flex flex-wrap gap-3">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">{job.level}</span>
                      <span className="text-gray-600 text-sm">📍 {job.location}</span>
                      <span className="text-gray-600 text-sm">💼 {job.type}</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{job.desc}</p>
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== BENEFITS ========== */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Benefits & Perks</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, i) => (
              <div key={i} className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-200 text-center">
                <div className="text-4xl mb-3">{benefit.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">Don't See Your Role?</h2>
          <p className="text-xl text-blue-100">We're always looking for talented people. Send us your resume and tell us what you'd like to work on.</p>
          <Link to="/contact" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition inline-block">
            Get In Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
