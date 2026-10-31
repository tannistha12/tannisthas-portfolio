"use client";
import React, { useEffect, useState, useRef } from "react";
import { useAnimation, motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

// Define certificate type – users should populate this array with their own certificates.
interface Certificate {
  title: string; // e.g., "AWS Certified Solutions Architect"
  issuer: string; // issuing organization
  image: string; // path under public/certificates, e.g., "/certificates/aws-solutions.png"
  status?: string; // optional status like "Verified" or date
}

// Placeholder data – replace with real certificates.
const certificates: Certificate[] = [
  {
    title: "Building Data Pipeline",
    issuer: "Coursera",
    image: "/certificates/Data-Pipeline.png",
    status: "Verified",
  },
  {
    title: "Data Storytelling with Power BI",
    issuer: "Edureka",
    image: "/certificates/Power-BI.png",
    status: "Verified",
  },
  {
    title: "Introduction to PySpark",
    issuer: "Coursera",
    image: "/certificates/PySpark.png",
    status: "Verified",
  },
  {
    title: "Version Control",
    issuer: "Meta",
    image: "/certificates/Version-Control.png",
    status: "Verified",
  },
  {
    title: "HCL Young Turks",
    issuer: "Naukri Campus",
    image: "/certificates/HCL-Young-Turks.png",
    status: "Verified",
  },
];

export default function Certificates() {
  const [selected, setSelected] = useState<Certificate | null>(null);
  const controls = useAnimation();
  const looped = [...certificates, ...certificates];
  const marqueeRef = useRef<HTMLDivElement>(null);

  const startMarquee = () => {
    controls.start({
      x: "-50%",
      transition: { repeat: Infinity, repeatType: "loop", ease: "linear", duration: 10 },
    });
  };

  useEffect(() => {
    startMarquee()
  }, []);

  const handleHoverStart = () => controls.stop();
  const handleHoverEnd = () => startMarquee();
  const handleDragEnd = () => startMarquee();

  // Close modal with Escape key and restore focus
  const previousFocusRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selected) {
        setSelected(null);
      }
    };
    if (selected) {
      previousFocusRef.current = document.activeElement as HTMLElement;
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  useEffect(() => {
    if (!selected && previousFocusRef.current) {
      previousFocusRef.current.focus();
    }
  }, [selected]);

  return (
    <section id="certificates" className="py-24 relative overflow-hidden bg-black/5">
      {/* Background neon pattern */}

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col mb-12 items-center lg:items-start">
          <span className="font-mono text-xs font-bold tracking-widest text-[#ff7b00] uppercase text-neon-pink">
            // 06. CERTIFICATES
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight mt-2 flex items-center gap-3">
            VALIDATIONS & BADGES <span className="w-12 h-1 bg-[#ff7b00] block rounded" />
          </h2>
        </div>

        {/* Marquee */}
        <div className="overflow-hidden whitespace-nowrap" aria-label="Certificates marquee" ref={marqueeRef}>
          <motion.div
            className="flex space-x-8"
            animate={controls}
            drag="x"
            onDragEnd={handleDragEnd}
            onHoverStart={handleHoverStart}
            onHoverEnd={handleHoverEnd}
            style={{ x: 0 }}
          >
            {looped.map((cert, idx) => (
              <motion.div
                key={idx}
                className="glass-panel border-4 p-4 w-64 flex-shrink-0 cursor-pointer hover:scale-105 hover:shadow-lg transition-all duration-300 relative group"
                onClick={() => setSelected(cert)}
              >
                <div
                  className="relative h-40 w-full mb-4 bg-black/20 rounded"
                  style={{ backgroundImage: `url(${cert.image})`, backgroundSize: "cover", backgroundPosition: "center" }}
                />
                <h3 className="font-display font-extrabold text-sm text-white group-hover:text-[#ff7b00] transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs text-muted/80 mt-1">{cert.issuer}</p>
                {cert.status && <p className="text-[9px] text-muted/60 mt-0.5">{cert.status}</p>}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-[#0b090f]/90 backdrop-blur-md"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 40 }}
              transition={{ type: "spring", damping: 22 }}
              className="relative w-full max-w-2xl glass-panel p-0 border-4 bg-black overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-black/50 text-white hover:bg-red-500 hover:text-black border border-white/20 transition-all"
                aria-label="Close Modal"
              >
                <X size={16} />
              </button>

              <div className="h-64 w-full bg-black/20" style={{
                backgroundImage: `url(${selected.image})`,
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              }} />

              <div className="p-6 bg-black/80">
                <h3 className="font-display font-extrabold text-xl text-white mb-2">{selected.title}</h3>
                <p className="text-sm text-muted/90 mb-1">Issued by: {selected.issuer}</p>
                {selected.status && <p className="text-xs text-muted/70">{selected.status}</p>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
