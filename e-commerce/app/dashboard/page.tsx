'use client';

import { DashboardAnalytics } from "@/components/dashboard-analytics"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function DashboardPage() {
  return (
        <main className="relative min-h-screen text-white overflow-hidden">
              {/* Background */}
              <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black" />
        
                {/* Animated grid */}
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
        
                {/* Glow blobs */}
                <div className="absolute top-1/3 left-1/2 w-[900px] h-[900px] -translate-x-1/2 rounded-full bg-blue-500/15 blur-[250px] animate-pulse" />
                <div className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full bg-purple-500/15 blur-[200px] animate-pulse delay-2000" />
                <div className="absolute bottom-0 right-0 w-[800px] h-[800px] rounded-full bg-cyan-500/15 blur-[240px] animate-pulse delay-1000" />
        
                {/* Noise overlay */}
                <div
                  className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
                  }}
                />
              </div>
        
              {/* Custom CSS */}
              <style jsx>{`
                @keyframes gridMove {
                  0% { transform: translate(0, 0); }
                  100% { transform: translate(100px, 100px); }
                }
              `}</style>
              <Navbar />
              <DashboardAnalytics />
              <Footer />
            </main>
  )
}
