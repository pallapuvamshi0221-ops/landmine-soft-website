import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function FAQ() {
  const faqItems = [
    {
      category: 'Services',
      items: [
        {
          q: 'What services do you offer?',
          a: 'We specialize in web development, mobile development, UI/UX design, backend systems, security consulting, cloud infrastructure, quality assurance, and data analytics solutions.',
        },
        {
          q: 'Do you offer custom solutions?',
          a: 'Yes! We tailor all solutions to your specific business needs. During the discovery phase, we understand your requirements and design solutions accordingly.',
        },
        {
          q: 'Can you work with my existing codebase?',
          a: 'Absolutely. We can integrate with, maintain, or scale your existing applications. Our team specializes in legacy modernization and technical debt reduction.',
        },
      ],
    },
    {
      category: 'Pricing & Timeline',
      items: [
        {
          q: 'What is your typical project timeline?',
          a: 'Small projects (4-6 weeks), medium projects (2-3 months), and large enterprise solutions (3-6 months) are typical timeframes. We provide detailed estimates during consultation.',
        },
        {
          q: 'How much does a project cost?',
          a: 'Pricing depends on project scope, complexity, and team size. We offer multiple engagement models: fixed-price, time-based, and dedicated teams.',
        },
        {
          q: 'Do you charge per hour or per project?',
          a: 'Both! We offer hourly rates starting at $85/hour, fixed-price projects, and dedicated team contracts. Choose what works best for your budget.',
        },
      ],
    },
    {
      category: 'Process & Communication',
      items: [
        {
          q: 'How do you handle project communication?',
          a: 'We maintain regular updates through weekly sync meetings, daily standups, detailed documentation, and a dedicated project manager assigned to your project.',
        },
        {
          q: 'Can I have direct access to developers?',
          a: 'Yes! We encourage direct communication. You\'ll have access to your project team and can discuss technical details whenever needed.',
        },
        {
          q: 'What happens if requirements change during development?',
          a: 'We\'re flexible and agile. Changes can be incorporated with minimal disruption. We\'ll assess the impact and adjust timelines if needed.',
        },
      ],
    },
    {
      category: 'Support & Maintenance',
      items: [
        {
          q: 'Do you provide post-launch support?',
          a: 'Yes! We provide maintenance packages ranging from basic bug fixes to full optimization and feature development support.',
        },
        {
          q: 'What is included in your support plans?',
          a: 'Support includes bug fixes, performance optimization, security patches, updates, and minor feature enhancements based on your plan level.',
        },
        {
          q: 'How long do you support a project?',
          a: 'We can support projects indefinitely with ongoing SLAs (Service Level Agreements). Typical support contracts are monthly or annually.',
        },
      ],
    },
    {
      category: 'Technical & Security',
      items: [
        {
          q: 'What technologies do you use?',
          a: 'We work with modern stacks: React, Vue, Node.js, Python, Java, PostgreSQL, MongoDB, AWS, Azure, Docker, Kubernetes, and more. We choose the best tech for your use case.',
        },
        {
          q: 'How do you ensure security?',
          a: 'We implement enterprise-grade security: SSL encryption, GDPR compliance, penetration testing, regular audits, secure coding practices, and robust access controls.',
        },
        {
          q: 'Do you sign NDAs?',
          a: 'Absolutely. We always sign non-disclosure agreements to protect your intellectual property and sensitive business information.',
        },
      ],
    },
    {
      category: 'Team & Process',
      items: [
        {
          q: 'Who will be working on my project?',
          a: 'You\'ll be assigned a team lead/architect, senior developers, and supporting engineers based on project needs. All team members have proven track records.',
        },
        {
          q: 'Can I scale my team up or down?',
          a: 'Yes! With dedicated teams or extended contracts, you can adjust team size based on project velocity and requirements.',
        },
        {
          q: 'What certifications do your team have?',
          a: 'Our team holds certifications in AWS, Azure, Google Cloud, Kubernetes, Agile/Scrum, and various programming frameworks.',
        },
      ],
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);
  const [openCategory, setOpenCategory] = useState(0);

  return (
    <div className="bg-white text-gray-900">
      {/* ========== HERO ========== */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-blue-100">Find answers to common questions about our services, process, and support.</p>
        </div>
      </section>

      {/* ========== FAQ CONTENT ========== */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {faqItems.map((category, catIdx) => (
              <div key={catIdx}>
                <h2 className="text-3xl font-bold mb-6 text-gray-900 pb-4 border-b-2 border-blue-600">
                  {category.category}
                </h2>
                <div className="space-y-4">
                  {category.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition">
                      <button
                        onClick={() => setOpenIndex(openIndex === `${catIdx}-${itemIdx}` ? null : `${catIdx}-${itemIdx}`)}
                        className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition"
                      >
                        <span className="text-lg font-semibold text-gray-900 text-left">{item.q}</span>
                        <span className={`text-2xl text-blue-600 transition transform ${openIndex === `${catIdx}-${itemIdx}` ? 'rotate-180' : ''}`}>
                          ▼
                        </span>
                      </button>
                      {openIndex === `${catIdx}-${itemIdx}` && (
                        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                          <p className="text-gray-600 leading-relaxed">{item.a}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-bold text-gray-900">Still have questions?</h2>
          <p className="text-xl text-gray-600">Don't see your answer here? Reach out to our team directly.</p>
          <div className="flex gap-4 justify-center">
            <Link to="/contact" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition inline-block">
              Get in Touch
            </Link>
            <Link to="/careers" className="border border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold py-3 px-8 rounded-lg transition inline-block">
              Join Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
