'use client';

import { Navbar } from "@/components/navbar";
import { AboutSection } from "@/components/about-section";
import { Footer } from "@/components/footer";
import { useRef, useEffect, useState, JSX } from 'react';
import { motion, useInView, Variants } from 'framer-motion';
import Image from 'next/image';

// TextAnimation Component Implementation
interface TextAnimationProps {
  text: string;
  as?: keyof JSX.IntrinsicElements;
  direction?: 'left' | 'right' | 'up' | 'down';
  lineAnime?: boolean;
  letterAnime?: boolean;
  classname?: string;
  variants?: Variants;
  once?: boolean;
}

function TextAnimation({
  text,
  as = 'h2',
  direction = 'up',
  lineAnime = false,
  letterAnime = false,
  classname = '',
  variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  },
  once = false,
}: TextAnimationProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin: '0px 0px -100px 0px' });
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !animated) {
      setAnimated(true);
    }
  }, [isInView, animated]);

  const Tag = as as keyof JSX.IntrinsicElements;

  if (lineAnime) {
    return (
      <div className="overflow-hidden">
        <motion.div
          initial={{ y: '100%' }}
          animate={isInView ? { y: 0 } : { y: '100%' }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <Tag ref={ref} className={classname}>
            {text}
          </Tag>
        </motion.div>
      </div>
    );
  }

  if (letterAnime) {
    return (
      <Tag ref={ref} className={classname}>
        {text.split('').map((char, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: index * 0.03 }}
          >
            {char}
          </motion.span>
        ))}
      </Tag>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants}
    >
      <Tag className={classname}>{text}</Tag>
    </motion.div>
  );
}

// Modern Team Cards Component
const teamMembers = [
  {
    id: '1',
    url: '/kuok_hao.jpg',
    title: 'Tan Kuok Hao',
    description: 'Leader, ML Engineer',
    tags: ['Leadership', 'Machine Learning', 'Innovation', 'Strategy', 'Technology'],
  },
  {
    id: '2',
    url: '/DSCF2056.JPG',
    title: 'Gan Zi Xiang',
    description: 'Full-Stack Developer',
    tags: ['Frontend', 'Backend', 'Development', 'Architecture', 'Coding'],
  },
  {
    id: '3',
    url: '/alyss.jpg',
    title: 'Alyssandra Gwenlyn Fong',
    description: 'Full-Stack Developer',
    tags: ['Web Development', 'Database', 'UI/UX', 'Programming', 'Design'],
  },
  {
    id: '4',
    url: '/jia_ru.jpg',
    title: 'Sim Jia Ru',
    description: 'Product & Business Lead',
    tags: ['Product Management', 'Strategy', 'Business', 'Growth', 'Analytics'],
  },
  {
    id: '5',
    url: '/ryan.jpg',
    title: 'Ryan Tan Jia Sheng',
    description: 'ML Engineer',
    tags: ['Machine Learning', 'AI', 'Data Science', 'Algorithms', 'Research'],
  },
];

function ModernTeamCards() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px 0px -100px 0px' });

  return (
    <div className="py-20 bg-gradient-to-br from-black-900 via-black-900/50 to-black-900">
      <div className="text-center mb-16">
        <TextAnimation
          text="Meet Our Team"
          variants={{
            hidden: { filter: 'blur(10px)', opacity: 0, y: 20 },
            visible: {
              filter: 'blur(0px)',
              opacity: 1,
              y: 0,
              transition: { ease: 'linear', duration: 0.7 },
            },
          }}
          classname="text-4xl font-semibold capitalize text-white mb-6 tracking-wider"
          once={true}
        />
        <TextAnimation
          as="p"
          letterAnime={true}
          text="The innovative minds behind our AI-powered car valuation platform."
          classname="text-xl w-3/5 mx-auto text-gray-300 leading-relaxed mb-6"
          variants={{
            hidden: { filter: 'blur(4px)', opacity: 0, y: 20 },
            visible: {
              filter: 'blur(0px)',
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.5,
              },
            },
          }}
          once={true}
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-6">
        {/* First row - 3 members */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {teamMembers.slice(0, 3).map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 60, scale: 0.8 }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                scale: 1,
                transition: { 
                  delay: index * 0.15,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1]
                }
              } : {}}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-gray-800 hover:border-black-500/50 transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black-500/20"
            >
              {/* Background Image with Overlay */}
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={member.url}
                  alt={member.title}
                  width={400}
                  height={320}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                
                {/* Floating Elements */}
                <div className="absolute top-4 right-4 w-3 h-3 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200 animate-pulse group-hover:animate-bounce" />
                <div className="absolute top-8 right-8 w-2 h-2 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-300 animate-pulse group-hover:animate-bounce" />
                <div className="absolute top-6 right-2 w-1.5 h-1.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-400 animate-pulse group-hover:animate-ping" />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl font-bold text-white mb-1 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 ">
                    {member.title}
                  </h3>
                  <p className="text-white font-medium mb-3 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200 group-hover:text-red-300">
                    {member.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-300">
                    {member.tags.slice(0, 3).map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2 py-1 text-xs bg-white/10 backdrop-blur-sm text-gray-300 rounded-full border border-white/20 group-hover:bg-blue-500/20 group-hover:border-blue-400/40 group-hover:text-blue-200 transition-all duration-300"
                        style={{
                          transitionDelay: `${300 + tagIndex * 100}ms`
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-500/30 transition-all duration-500 pointer-events-none group-hover:animate-pulse" />
                
                {/* Shimmer Effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
                
                {/* Particle Effects */}
                <div className="absolute top-1/2 left-1/4 w-1 h-1 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500 delay-600" />
                <div className="absolute top-1/3 left-3/4 w-0.5 h-0.5 bg-green-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-all duration-500 delay-700" />
              </div>

              {/* Bottom Glow */}
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 group-hover:animate-pulse" />
              
              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-0 h-0 border-l-[20px] border-l-transparent border-b-[20px] border-b-transparent group-hover:border-b-blue-500/30 transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Second row - 2 members centered */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {teamMembers.slice(3, 5).map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 60, scale: 0.8 }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                scale: 1,
                transition: { 
                  delay: (index + 3) * 0.15,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1]
                }
              } : {}}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-gray-800 hover:border-black-500/50 transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black-500/20"
            >
              {/* Background Image with Overlay */}
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={member.url}
                  alt={member.title}
                  width={400}
                  height={320}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                
                {/* Floating Elements */}
                <div className="absolute top-4 right-4 w-3 h-3 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200 animate-pulse group-hover:animate-bounce" />
                <div className="absolute top-8 right-8 w-2 h-2 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-300 animate-pulse group-hover:animate-bounce" />
                <div className="absolute top-6 right-2 w-1.5 h-1.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-400 animate-pulse group-hover:animate-ping" />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl font-bold text-white mb-1 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 ">
                    {member.title}
                  </h3>
                  <p className="text-white font-medium mb-3 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200 group-hover:text-blue-300">
                    {member.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-300">
                    {member.tags.slice(0, 3).map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2 py-1 text-xs bg-white/10 backdrop-blur-sm text-gray-300 rounded-full border border-white/20 group-hover:bg-blue-500/20 group-hover:border-blue-400/40 group-hover:text-blue-200 transition-all duration-300"
                        style={{
                          transitionDelay: `${300 + tagIndex * 100}ms`
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-500/30 transition-all duration-500 pointer-events-none group-hover:animate-pulse" />
                
                {/* Shimmer Effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
                
                {/* Particle Effects */}
                <div className="absolute top-1/2 left-1/4 w-1 h-1 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500 delay-600" />
                <div className="absolute top-1/3 left-3/4 w-0.5 h-0.5 bg-green-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-all duration-500 delay-700" />
              </div>

              {/* Bottom Glow */}
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 group-hover:animate-pulse" />
              
              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-0 h-0 border-l-[20px] border-l-transparent border-b-[20px] border-b-transparent group-hover:border-b-blue-500/30 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="relative min-h-screen text-white overflow-hidden">
      {/* Enhanced Background with Multiple Layers */}
      <div className="absolute inset-0 -z-10">
        {/* Base gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black-900 via-black-900/50 to-black-900" />
        
        {/* Animated grid pattern */}
        <div className="absolute inset-0 opacity-20">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '100px 100px',
              animation: 'gridMove 20s linear infinite'
            }}
          />
        </div>

        {/* Floating geometric shapes */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-32 h-32 border border-blue-500/30 rotate-45 animate-spin-slow" />
          <div className="absolute top-1/4 right-32 w-24 h-24 border border-purple-500/40 rounded-full animate-pulse" />
          <div className="absolute bottom-1/3 left-1/4 w-16 h-16 bg-cyan-500/10 rotate-12 animate-float" />
          <div className="absolute top-1/2 right-1/4 w-20 h-20 border-2 border-pink-500/30 transform rotate-45 animate-bounce-slow" />
        </div>

        {/* Enhanced glow effects */}
        <div className="absolute top-1/3 left-1/2 w-[900px] h-[900px] -translate-x-1/2 rounded-full bg-blue-500/15 blur-[250px] animate-pulse" />
        <div className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full bg-purple-500/15 blur-[200px] animate-pulse delay-2000" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[800px] rounded-full bg-cyan-500/15 blur-[240px] animate-pulse delay-1000" />
        
        {/* Moving particles effect */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-blue-400/20 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>

        {/* Gradient mesh overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/60" />
        
        {/* Subtle noise texture */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
          }}
        />
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(100px, 100px); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0px) rotate(45deg); }
          50% { transform: translateY(-10px) rotate(45deg); }
        }
        
        .animate-spin-slow {
          animation: spin-slow 15s linear infinite;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}</style>

      <Navbar />
      
      {/* Hero Section with Animations */}
      <div className="h-screen grid place-content-center relative z-10">
        <TextAnimation
          text="Discover Your Car's True Value"
          as="h1"
          variants={{
            hidden: { filter: 'blur(10px)', opacity: 0, y: 30 },
            visible: {
              filter: 'blur(0px)',
              opacity: 1,
              y: 0,
              transition: { ease: 'linear', duration: 0.8 },
            },
          }}
          classname="text-5xl font-semibold text-center mb-8"
          once={true}
        />
        <TextAnimation
          as="p"
          letterAnime={true}
          text="Every car is verified with detailed history reports and quality inspections for your peace of mind."
          classname="text-xl text-gray-300 text-center"
          variants={{
            hidden: { filter: 'blur(4px)', opacity: 0, y: 20 },
            visible: {
              filter: 'blur(0px)',
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.6,
                delay: 0.3,
              },
            },
          }}
          once={true}
        />
        <TextAnimation
          as="p"
          letterAnime={true}
          text="Our advanced AI analyzes market trends, vehicle condition, and historical data to provide accurate price predictions and fair valuations."
          classname="text-xl text-gray-300 text-center mb-12"
          variants={{
            hidden: { filter: 'blur(4px)', opacity: 0, y: 20 },
            visible: {
              filter: 'blur(0px)',
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.6,
                delay: 0.6,
              },
            },
          }}
          once={true}
        />
        <motion.div
          className="animate-bounce flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          <svg className="w-12 h-12 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </div>

      {/* Trusted Marketplace Section with Enhanced Background */}
      <div className="py-20 text-center relative">
        {/* Section background effect */}
        <div className="absolute absolute inset-0 bg-gradient-to-br from-black-900 via-black-900/50 to-black-900" />
        <div className="absolute inset-0">
          <div className="absolute top-10 left-20 w-64 h-64 border border-blue-500/20 rounded-full animate-spin-slow" />
          <div className="absolute bottom-10 right-20 w-48 h-48 border border-purple-500/20 transform rotate-45 animate-pulse" />
        </div>
        
        <div className="relative z-10">
          <TextAnimation
            text="Trusted Marketplace"
            variants={{
              hidden: { filter: 'blur(10px)', opacity: 0, y: 20 },
              visible: {
                filter: 'blur(0px)',
                opacity: 1,
                y: 0,
                transition: { ease: 'linear', duration: 0.7 },
              },
            }}
            classname="text-4xl font-semibold capitalize text-white mb-10"
            once={true}
          />
          <TextAnimation
            as="p"
            letterAnime={true}
            text="Every car is verified with detailed history reports and quality inspections for your peace of mind."
            classname="text-xl w-3/5 mx-auto text-gray-300 mt-6 leading-relaxed"
            variants={{
              hidden: { filter: 'blur(4px)', opacity: 0, y: 20 },
              visible: {
                filter: 'blur(0px)',
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.5,
                },
              },
            }}
            once={true}
          />
        </div>
      </div>

      {/* AI Price Prediction Section */}
      <div className="py-20 px-8 text-left flex justify-start relative">
        {/* Section background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black-900 via-black-900/50 to-black-900" />
        <div className="w-full max-w-3xl ml-8 relative z-10">
          <TextAnimation
            text="AI Price Prediction"
            direction="left"
            lineAnime={true}
            classname="text-4xl font-semibold capitalize text-white"
            once={true}
          />
          <TextAnimation
            as="p"
            letterAnime={true}
            text="Our advanced AI analyzes market trends to provide accurate price predictions and fair valuations."
            classname="text-xl w-4/5 text-gray-300 mt-12 leading-relaxed"
            variants={{
              hidden: { filter: 'blur(4px)', opacity: 0, y: 20 },
              visible: {
                filter: 'blur(0px)',
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.5,
                },
              },
            }}
            once={true}
          />
        </div>
      </div>

      {/* Easy Selling Section */}
      <div className="py-32 px-8 text-right flex justify-end relative">
        {/* Section background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black-900 via-black-900/50 to-black-900" />
        
        <div className="w-full max-w-3xl mr-8 relative z-10">
          <TextAnimation
            text="Easy Selling"
            direction="right"
            lineAnime={true}
            classname="text-4xl font-semibold capitalize text-white mb-10"
            once={true}
          />
          <TextAnimation
            as="p"
            letterAnime={true}
            text="List your car in minutes with instant price estimates and connect with serious buyers quickly."
            classname="text-xl w-4/5 text-gray-300 mt-6 leading-relaxed ml-auto"
            variants={{
              hidden: { filter: 'blur(4px)', opacity: 0, y: 20 },
              visible: {
                filter: 'blur(0px)',
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.5,
                },
              },
            }}
            once={true}
          />
        </div>
      </div>

      {/* Team Section */}
      <ModernTeamCards />
      <AboutSection />
      <Footer />
    </main>
  );
}