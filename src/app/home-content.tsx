"use client";

import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Preloader } from "@/components/preloader";
import { CustomCursor } from "@/components/effects/custom-cursor";
import { Background } from "@/components/effects/background";
import { Nav } from "@/components/nav";
import { Marquee } from "@/components/marquee";
import { Hero } from "@/sections/hero";
import { About } from "@/sections/about";
import { Skills } from "@/sections/skills";
import { Projects } from "@/sections/projects";
import { Experience } from "@/sections/experience";
import { Contact } from "@/sections/contact";

export function HomeContent() {
  const [booted, setBooted] = useState(false);
  const handleDone = useCallback(() => setBooted(true), []);

  return (
    <>
      <Preloader onDone={handleDone} />
      <CustomCursor />
      <Background />

      <AnimatePresence>
        {booted && (
          <motion.div
            key="site"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <Nav />
            <main>
              <Hero />
              <Marquee />
              <About />
              <Skills />
              <Projects />
              <Experience />
              <Contact />
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
