import React from 'react';

export default function About() {
  return (
    <div className="space-y-16 py-16 animate-fade-in">
      <section className="max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">About Landmine Soft</h1>
        <p className="text-gray-600">
          We are a dynamic IT and software services company committed to delivering
          high-quality solutions for businesses of all sizes.
        </p>
      </section>

      <section className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-600">
            To empower organizations by building innovative software that solves real
            problems and accelerates growth.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
          <p className="text-gray-600">
            To be a trusted global partner for digital transformation, recognized for
            our expertise and commitment to excellence.
          </p>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Problems We Solve</h2>
          <ul className="list-disc ml-6 text-gray-600">
            <li>Lack of digital presence</li>
            <li>Outdated software systems</li>
            <li>Poor user experience</li>
            <li>Scalability challenges</li>
          </ul>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Core Values</h2>
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 text-center">
            <div>
              <h3 className="font-semibold">Innovation</h3>
            </div>
            <div>
              <h3 className="font-semibold">Integrity</h3>
            </div>
            <div>
              <h3 className="font-semibold">Excellence</h3>
            </div>
            <div>
              <h3 className="font-semibold">Collaboration</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Our Team</h2>
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'John Doe', role: 'CEO' },
              { name: 'Jane Smith', role: 'CTO' },
              { name: 'Mike Johnson', role: 'Lead Developer' },
              { name: 'Emily Davis', role: 'Design Head' },
            ].map((member) => (
              <div key={member.name} className="text-center">
                <div className="w-24 h-24 mx-auto bg-gray-300 rounded-full mb-4"></div>
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
