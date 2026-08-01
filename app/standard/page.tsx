'use client';

import React from 'react';
import Link from 'next/link';
import { projects, otherWorks } from '../../data';

export default function StandardPortfolio() {
  const brutalColors = ['bg-brutal-pink', 'bg-white', 'bg-brutal-yellow', 'bg-brutal-blue'];

  return (
    <div className="min-h-screen bg-[#0D0D0D] font-sans text-[#e2e2e2] overflow-x-hidden selection:bg-brutal-yellow selection:text-black">
      {/* TopNavBar */}
      <header className="bg-[#0D0D0D] w-full top-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-b-2 border-white z-50 sticky">
        <div className="flex justify-between items-center w-full px-6 py-3 max-w-7xl mx-auto">
          <Link href="/" className="text-2xl font-bold text-white tracking-tighter">
            Abinash Mohanty
          </Link>
          <nav className="hidden md:flex gap-12">
            <a className="text-white font-bold border-b-2 border-white hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all active:translate-x-[4px] active:translate-y-[4px] active:shadow-none text-sm" href="#projects">Projects</a>
            <a className="text-gray-400 hover:text-white hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all active:translate-x-[4px] active:translate-y-[4px] active:shadow-none text-sm" href="#experience">Experience</a>
            <a className="text-gray-400 hover:text-white hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all active:translate-x-[4px] active:translate-y-[4px] active:shadow-none text-sm" href="#contact">Contact</a>
          </nav>
          <a href="#contact" className="bg-brutal-yellow text-black font-bold text-sm px-6 py-2 rounded-brutal brutal-shadow-black hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all active:translate-x-[4px] active:translate-y-[4px] active:shadow-none hidden md:block">
            Hire Me
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 md:px-12 space-y-20 py-20">
        {/* Hero Section */}
        <section className="relative min-h-[500px] flex flex-col justify-center items-center text-center mt-12">
          <div className="absolute top-10 left-10 md:left-20 rotate-[-15deg] text-brutal-yellow opacity-80">
            <svg className="w-16 h-16 fill-current" viewBox="0 0 24 24"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
          </div>
          <div className="absolute bottom-20 right-10 md:right-32 rotate-[10deg] text-brutal-pink opacity-80">
            <svg className="w-12 h-12 fill-current" viewBox="0 0 24 24"><path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"/></svg>
          </div>
          
          <div className="relative z-10 max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
              Software Engineer &<br/> Systems Builder
            </h1>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              I build scalable backends, real-time sync protocols, and intuitive generative UIs. Let's create something impactful.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
              <a href="#projects" className="bg-brutal-grey text-black font-bold text-xl px-12 py-3 rounded-brutal brutal-shadow-black w-full sm:w-auto text-center">
                View Work
              </a>
              <a href="#contact" className="bg-brutal-yellow text-black font-bold text-xl px-12 py-3 rounded-brutal brutal-shadow-black w-full sm:w-auto text-center">
                Get in Touch
              </a>
            </div>
          </div>
          
          <div className="absolute top-20 right-0 md:-right-10 bg-brutal-pink text-black p-6 rounded-brutal brutal-shadow-black rotate-[5deg] max-w-[200px] hidden lg:block">
            <p className="font-bold text-sm">Building digital rebellion in code.</p>
            <div className="absolute -bottom-4 left-4 w-0 h-0 border-l-[10px] border-l-transparent border-t-[20px] border-t-brutal-pink border-r-[10px] border-r-transparent"></div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="bg-white text-black rounded-brutal pt-12 pb-20 px-6 md:px-12 relative mt-20 notebook-grid brutal-shadow-black">
          {/* Notebook Holes */}
          <div className="absolute top-4 left-0 w-full flex justify-around px-10">
            <div className="w-6 h-6 rounded-full bg-[#0D0D0D] border-2 border-black brutal-shadow-black"></div>
            <div className="w-6 h-6 rounded-full bg-[#0D0D0D] border-2 border-black brutal-shadow-black"></div>
            <div className="w-6 h-6 rounded-full bg-[#0D0D0D] border-2 border-black brutal-shadow-black"></div>
            <div className="w-6 h-6 rounded-full bg-[#0D0D0D] border-2 border-black brutal-shadow-black"></div>
          </div>

          <h2 className="text-4xl font-bold mb-12 text-center mt-8">Selected Projects</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
            {/* Overlapping Sticker */}
            <div className="absolute -top-16 -right-5 z-20 bg-brutal-pink text-black w-32 h-32 rounded-full flex items-center justify-center text-center p-3 brutal-shadow-black rotate-[15deg]">
              <span className="font-bold text-lg leading-tight">100% Shipped</span>
            </div>
            
            {projects.slice(0, 6).map((project, idx) => {
              const bgClass = brutalColors[idx % brutalColors.length];
              const borderClass = bgClass === 'bg-white' ? 'border-2 border-black' : '';
              
              return (
                <a key={project.id} href={project.url} target="_blank" rel="noreferrer" className={`${bgClass} p-6 rounded-brutal brutal-shadow-black flex flex-col justify-between aspect-square ${borderClass} group hover:-translate-y-2 transition-transform`}>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                    <p className="text-sm font-medium opacity-90 line-clamp-4">{project.description}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="text-xs font-bold border-2 border-black px-2 py-1 bg-white">{tag}</span>
                    ))}
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="mt-20">
          <h2 className="text-4xl font-bold mb-10 text-white">Other Work & Achievements</h2>
          <div className="space-y-6">
            {otherWorks.map((work) => (
              <div key={work.id} className="bg-brutal-blue p-8 rounded-brutal brutal-shadow border-2 border-white flex flex-col md:flex-row gap-6 justify-between items-start md:items-center text-black">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-bold px-2 py-1 bg-white border-2 border-black uppercase tracking-wider">{work.category}</span>
                    <span className="text-sm font-bold opacity-70">{work.year}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{work.title}</h3>
                  <p className="text-sm font-medium max-w-2xl">{work.description}</p>
                </div>
                {work.url && (
                  <a href={work.url} target="_blank" rel="noreferrer" className="bg-brutal-yellow px-6 py-3 rounded-brutal brutal-shadow-black font-bold whitespace-nowrap border-2 border-black">
                    View Link
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Lead Gen Form (Contact) */}
        <section id="contact" className="mt-20 flex justify-center">
          <div className="bg-[#e6eb00] text-black p-10 rounded-brutal brutal-shadow-black max-w-2xl w-full relative">
             <div className="absolute -top-6 -right-6 text-brutal-pink">
                <svg className="w-16 h-16 fill-current rotate-45" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM11 19.93C7.06 19.43 4 16.05 4 12C4 7.95 7.06 4.57 11 4.07V19.93ZM13 4.07C16.94 4.57 20 7.95 20 12C20 16.05 16.94 19.43 13 19.93V4.07Z"/></svg>
             </div>
             <h2 className="text-4xl font-bold mb-6">Let's build something.</h2>
             <p className="mb-8 font-medium">Currently open for new opportunities. Reach out if you'd like to chat about a project or just say hi.</p>
             <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
               <input type="text" placeholder="Name" className="w-full p-4 border-2 border-black rounded-brutal brutal-shadow-black font-medium" />
               <input type="email" placeholder="Email" className="w-full p-4 border-2 border-black rounded-brutal brutal-shadow-black font-medium" />
               <textarea placeholder="Message" rows={4} className="w-full p-4 border-2 border-black rounded-brutal brutal-shadow-black font-medium"></textarea>
               <button className="bg-brutal-pink text-black font-bold text-xl px-12 py-4 rounded-brutal brutal-shadow-black w-full hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all border-2 border-black">
                 Send Message
               </button>
             </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#1a1c1c] border-t-2 border-white mt-20">
        <div className="flex flex-col md:flex-row justify-between items-center w-full px-12 py-8 gap-6 max-w-7xl mx-auto">
          <div className="text-2xl font-bold text-white tracking-tighter">
            Abinash
          </div>
          <p className="text-sm text-gray-400 font-medium">© 2026 Abinash Mohanty. Built with Next.js & Tailwind CSS.</p>
          <nav className="flex gap-6">
            <a className="text-sm font-bold text-gray-300 hover:text-white transition-colors" href="https://github.com/AbinashIIITB" target="_blank" rel="noreferrer">GitHub</a>
            <a className="text-sm font-bold text-gray-300 hover:text-white transition-colors" href="#" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="text-sm font-bold text-gray-300 hover:text-white transition-colors" href="#" target="_blank" rel="noreferrer">Twitter</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
