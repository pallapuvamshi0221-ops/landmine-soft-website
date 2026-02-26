import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // send to serverless function
      const resp = await fetch('/api/sendEmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!resp.ok) throw new Error('network response not ok');
      alert('Thank you for your message! We will contact you soon.');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      console.error(err);
      alert('There was an error submitting the form. Please try again later.');
    }
  };

  const contactMethods = [
    {
      icon: '📧',
      title: 'Email',
      detail: 'hello@landminesoft.com',
      link: 'mailto:hello@landminesoft.com',
    },
    {
      icon: '📞',
      title: 'Phone',
      detail: '+1 (555) 123-4567',
      link: 'tel:+15551234567',
    },
    {
      icon: '📍',
      title: 'Address',
      detail: 'San Francisco, CA',
      link: '#',
    },
  ];

  const faqs = [
    {
      q: 'What is your typical project timeline?',
      a: 'Project timelines vary based on scope and complexity. Small projects typically take 4-6 weeks, while larger enterprise solutions may take 3-6 months. We provide detailed timelines during the discovery phase.',
    },
    {
      q: 'Do you provide support after project completion?',
      a: 'Yes! We provide ongoing support packages ranging from basic bug fixes to full maintenance and optimization.',
    },
    {
      q: 'How do you handle communication?',
      a: 'We maintain regular updates through weekly meetings, detailed documentation, and a dedicated project manager.',
    },
    {
      q: 'What industries do you work with?',
      a: 'We have experience with fintech, e-commerce, healthcare, SaaS, education, and more.',
    },
  ];

  return (
    <div className="bg-white text-gray-900">
      {/* ========== HERO ========== */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Get In Touch</h1>
          <p className="text-xl text-blue-100">We'd love to hear from you. Send us a message and we'll get back to you as soon as possible.</p>
        </div>
      </section>

      {/* ========== CONTACT FORM & INFO ========== */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="text-3xl font-bold mb-8">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
                >
                  <option value="">Select a subject</option>
                  <option value="project">New Project</option>
                  <option value="consultation">Consultation</option>
                  <option value="support">Support</option>
                  <option value="partnership">Partnership</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
            <div className="space-y-6 mb-12">
              {contactMethods.map((method, i) => (
                <a
                  key={i}
                  href={method.link}
                  className="block p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200 hover:shadow-md transition"
                >
                  <div className="text-4xl mb-3">{method.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{method.title}</h3>
                  <p className="text-gray-600">{method.detail}</p>
                </a>
              ))}
            </div>

            {/* Quick Response */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-lg border border-green-200">
              <h3 className="text-xl font-bold mb-4 text-gray-900">Quick Response</h3>
              <p className="text-gray-700">We typically respond to inquiries within 24 hours. For urgent matters, feel free to call us directly!</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FAQ ========== */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-600">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== MAP ========== */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Our Location</h2>
          <div className="bg-gray-300 rounded-lg h-96 flex items-center justify-center">
            <div className="text-center p-8">
              <p className="text-4xl mb-4">📍</p>
              <p className="text-gray-700 font-semibold">San Francisco, CA 94105</p>
              <p className="text-gray-600 text-sm mt-2">123 Tech Street</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
