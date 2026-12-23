import AboutBlock from "@/components/AboutBlock";
import ContactLinks from "@/components/ContactLinks";
import NavBlock from "@/components/NavBlock";
import ProjectsBlock from "@/components/ProjectsBlock";
import ResumeBlock from "@/components/ResumeBlock";
import { PaperMeshGradient, PaperDithering } from "@/components/paper-design";
import { Inter, Inter_Tight } from "next/font/google";
import Head from "next/head";
import { useEffect, useRef, useState } from "react";

const inter = Inter({ subsets: ["latin"], weight: "variable" });
const interTight = Inter_Tight({ subsets: ["latin"], weight: "variable" });

const sectionIds = ["about", "experience", "projects"];

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0]);
  const aboutRef = useRef();
  const expRef = useRef();
  const proRef = useRef();
  useEffect(() => {
    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "0px 0px -20% 0px" },
    );
    setTimeout(() => {
      // Find and observe all elements
      sectionIds.forEach((id) => {
        const element = document.getElementById(id);
        if (element) {
          observer.observe(element);
        }
      });
    }, 100);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Head>
        <title>
          Isaac Weymouth | Marketing Web Developer &amp; Full-Stack Engineer
        </title>
        <meta
          name="description"
          content="Isaac Weymouth builds scalable marketing websites, SEO/AEO-aware content experiences, conversion-focused landing pages, and practical workflow automations."
        />
        <style>
          {`
            :root {
              --font-inter: ${inter.style.fontFamily};
              --font-inter-tight: ${interTight.style.fontFamily};
            }
          `}
        </style>
      </Head>
      <main
        className={`gradient-background relative flex min-h-[calc(100vh-2rem)] max-w-[100vw] flex-col items-center justify-between bg-[#01223B] px-2 py-4 font-sans text-white antialiased lg:p-8`}
      >
        <PaperDithering />
        <div className="container mx-auto flex max-w-full flex-auto flex-wrap justify-center rounded-lg bg-fin-blue lg:flex-nowrap lg:bg-transparent">
          {/* px-8 pt-24 */}
          <div className="glass-border z-10 flex-auto items-start rounded-lg px-6 pt-6 backdrop-blur-3xl lg:sticky lg:top-8 lg:flex lg:max-h-[calc(100vh-4rem)] lg:max-w-md lg:flex-col lg:justify-between lg:px-8 lg:pt-6">
            <NavBlock activeSection={activeSection} />
            <ContactLinks />
          </div>
          <article className="flex w-full max-w-5xl flex-col gap-16 rounded-r-lg border-fin-blue-lighter2 bg-transparent pb-8 pt-16 lg:gap-36 lg:px-16">
            <AboutBlock />
            {/* <BentoBlock /> */}
            <ResumeBlock />
            <ProjectsBlock />
          </article>
        </div>
      </main>
    </>
  );
}
