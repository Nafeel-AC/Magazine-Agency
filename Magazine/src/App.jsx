"use client";

import React, { useState, useRef } from "react";
import { motion, useMotionValue } from "framer-motion";
import { ArrowRight, Menu, Search } from "lucide-react";
import { FloatingImage, ArticleRow, Marquee, articles, EditorsNote, VisualIndex, CategoryList, PremiumBanner, MinimalQuote, EditorialSpotlight, TheArchive, } from "@/src/components/CoreLandingPages/CompleteLandingPages/tsx/Magazine";

// --- Main Page --

export default function App() {
    const [activeIndex, setActiveIndex] = useState(-1); // -1 means nothing hovered
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const containerRef = useRef(null);

    const handleMouseMove = (e) => {
        // Update Framer Motion values directly for performance
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
    };

    return (
        <main
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setActiveIndex(-1)}
            className="min-h-screen w-full bg-[#f4f4f0] text-black selection:bg-black selection:text-white font-sans"
        >
            {/* Floating Image Component */}
            <FloatingImage
                activeIndex={activeIndex}
                x={mouseX}
                y={mouseY}
                articles={articles}
            />

            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-6 mix-blend-difference text-white md:px-12 pointer-events-none">
                <div className="text-xl font-bold tracking-tighter uppercase pointer-events-auto cursor-pointer">Vogue.2125</div>
                <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest pointer-events-auto">
                    <a href="#" className="hover:underline underline-offset-4">Issues</a>
                    <a href="#" className="hover:underline underline-offset-4">Shop</a>
                    <a href="#" className="hover:underline underline-offset-4">Membership</a>
                </div>
                <div className="flex items-center gap-4 pointer-events-auto cursor-pointer">
                    <Search className="h-5 w-5" />
                    <Menu className="h-5 w-5 md:hidden" />
                </div>
            </nav>

            {/* Premium Editorial Hero Section */}
            <section className="relative w-full min-h-screen flex flex-col justify-between p-6 md:p-12 border-b border-black bg-[#f4f4f0] overflow-hidden pt-32">
                {/* Background Editorial Image */}
                <div className="absolute top-4 right-4 bottom-4 w-full md:w-[70%] z-0 rounded-sm overflow-hidden hidden md:block">
                    <motion.div
                        className="w-full h-full"
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1679163096018-3f75b9c07246?q=80&w=1171&auto=format&fit=crop"
                            className="w-full h-full object-cover grayscale opacity-80"
                            alt="Hero Editorial"
                        />
                    </motion.div>
                </div>

                {/* Mobile Background Image */}
                <div className="absolute inset-x-4 top-24 bottom-4 z-0 rounded-sm overflow-hidden md:hidden">
                    <img
                        src="https://images.unsplash.com/photo-1600164319491-155822361099?q=80&w=1600&auto=format&fit=crop"
                        className="w-full h-full object-cover grayscale opacity-60"
                        alt="Hero Editorial"
                    />
                    {/* Gradient completely covers right side text for readability on mobile */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#f4f4f0] via-[#f4f4f0]/80 to-transparent"></div>
                </div>

                {/* Top Nav/Meta area inside Hero */}
                <div className="relative z-10 flex justify-between items-start md:items-end w-full max-w-7xl">
                    <div className="flex flex-col gap-2">
                        <span className="font-mono text-xs uppercase tracking-widest text-black/70">Issue No. 14</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-black border-b border-black pb-1">The Earth Edition</span>
                    </div>
                    <span className="font-mono text-xs uppercase tracking-widest text-black/70 right-0">MMXXIV</span>
                </div>

                {/* Hero Content */}
                <div className="relative z-10 w-full max-w-7xl flex flex-col justify-end mt-24 md:mt-0">
                    <h1 className="font-serif text-[22vw] md:text-[14vw] leading-[0.75] tracking-tighter text-black uppercase mix-blend-normal">
                        <motion.span
                            initial={{ y: "100%", opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="block overflow-hidden"
                        >
                            AVANT
                        </motion.span>
                        <motion.span
                            initial={{ y: "100%", opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="block italic md:ml-[15vw] overflow-hidden text-black md:text-white md:mix-blend-difference"
                        >
                            GARDE.
                        </motion.span>
                    </h1>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-16 md:mt-24">
                        <div className="md:col-span-4 font-mono text-xs leading-relaxed uppercase tracking-wide text-black md:text-white md:mix-blend-difference max-w-sm">
                            <strong className="text-black md:text-white">Editorial Brief —</strong><br /><br />
                            A deep dive into the intersection of brutalist web architecture and high-end editorial layouts. Exploring the limits of digital space as a canvas for raw expression.
                        </div>
                        <div className="md:col-span-8 flex justify-start md:justify-end items-end md:mix-blend-difference">
                            <button className="group rounded-full border border-black md:border-white px-8 py-4 text-black md:text-white hover:bg-black md:hover:bg-white hover:text-white md:hover:text-black transition-all duration-300 flex items-center gap-4">
                                <span className="uppercase text-xs font-bold tracking-widest">Read Issue</span>
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <Marquee text="Latest Stories &bull; Breaking News &bull; Visual Essays &bull; " />

            {/* Interactive Article List */}
            <section className="px-6 md:px-12 py-24 min-h-[50vh]">
                <div className="mb-12 flex items-center gap-2">
                    <span className="h-2 w-2 bg-red-600 rounded-full animate-pulse" />
                    <span className="font-mono text-xs uppercase tracking-widest text-neutral-500">Featured Stories</span>
                </div>

                <div className="flex flex-col">
                    {articles.map((article, index) => (
                        <ArticleRow
                            key={index}
                            index={index}
                            {...article}
                            setIndex={setActiveIndex}
                        />
                    ))}
                </div>
            </section>

            {/* New Magazine Sections */}
            <EditorialSpotlight />
            <EditorsNote />
            <MinimalQuote />
            <VisualIndex />
            <CategoryList />
            <PremiumBanner />
            <TheArchive />

            {/* Footer */}
            <footer className="bg-black text-[#f4f4f0] px-6 py-24 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <h2 className="font-serif text-6xl md:text-8xl">Sub.</h2>
                        <p className="mt-4 max-w-sm text-neutral-400">
                            Subscribe to our weekly dispatch of digital artifacts and design critique.
                        </p>
                        <div className="mt-8 flex border-b border-white/20 pb-2">
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="w-full bg-transparent outline-none placeholder:text-neutral-600 font-mono uppercase"
                            />
                            <button className="uppercase text-xs font-bold tracking-widest hover:text-white/70">Submit</button>
                        </div>
                    </div>
                    <div className="flex flex-col justify-end text-right">
                        <div className="flex justify-end gap-4 mb-8">
                            {['Instagram', 'Twitter', 'Are.na'].map(social => (
                                <a key={social} href="#" className="font-mono text-xs uppercase hover:underline">{social}</a>
                            ))}
                        </div>
                        <p className="font-mono text-[10px] text-neutral-600 uppercase">
                            © 2125 The Agency. All Rights Reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </main>
    );
}
