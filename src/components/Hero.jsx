import React from 'react';
import { Link } from 'react-router-dom';
import { ScrollRevealGroup } from '../hooks/useScrollReveal';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Gradient Mesh Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent/30 rounded-full mix-blend-screen filter blur-3xl animate-mesh-morph" />
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-accent/20 rounded-full mix-blend-screen filter blur-3xl animate-mesh-morph" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-accent/20 rounded-full mix-blend-screen filter blur-3xl animate-mesh-morph" style={{ animationDelay: '4s' }} />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollRevealGroup className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - Asymmetric */}
          <div className="space-y-8">
            <div className="scroll-reveal">
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-heading font-bold leading-tight mb-4">
                <span className="text-gradient">Transform</span>
                <br />
                <span className="text-accent neon-glow">Digital</span>
                <br />
                <span>Reality</span>
              </h1>
            </div>
            <p className="scroll-reveal text-lg text-gray-200 max-w-lg leading-relaxed" style={{ transitionDelay: '0.1s' }}>
              Experience the future of web development. We craft immersive digital solutions that push boundaries and redefine possibilities.
            </p>
            <div className="scroll-reveal flex gap-4" style={{ transitionDelay: '0.2s' }}>
              <Link
                to="/contact"
                className="group relative px-8 py-4 overflow-hidden rounded-lg glass glass-hover shadow-3d hover:shadow-3d-lg transition-all duration-300 magnetic-hover">
                <span className="relative z-10 text-accent font-semibold group-hover:text-white">Start Project</span>
                <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 border border-accent/50 rounded-lg text-accent hover:border-accent hover:shadow-3d transition-all duration-300 magnetic-hover font-semibold">
                Explore Services
              </Link>
            </div>
          </div>

          {/* Right Visual - Floating Elements */}
          <div className="relative h-96 lg:h-full hidden lg:block">
            {/* Floating Glass Cards */}
            <div className="absolute top-0 right-0 w-64 h-64 glass shadow-3d rounded-2xl p-6 float animate-scale-pop">
              <div className="w-full h-full bg-gradient-to-br from-accent/20 to-accent/20 rounded-lg flex items-center justify-center">
                <span className="text-4xl font-heading text-accent neon-glow">AI</span>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 w-56 h-56 glass shadow-3d-lg rounded-2xl p-6 float-delayed animate-scale-pop" style={{ animationDelay: '0.2s' }}>
              <div className="w-full h-full bg-gradient-to-br from-accent/20 to-accent/20 rounded-lg flex items-center justify-center">
                <span className="text-4xl font-heading text-accent">Web3</span>
              </div>
            </div>
            <div className="absolute top-1/2 right-1/4 w-48 h-48 glass shadow-3d rounded-full flex items-center justify-center float" style={{ animationDelay: '1s' }}>
              <span className="text-3xl font-heading text-accent neon-glow">Tech</span>
            </div>
          </div>
        </ScrollRevealGroup>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <svg className="w-6 h-6 text-accent neon-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
} 
