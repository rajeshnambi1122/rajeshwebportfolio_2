"use client";

import { useEffect, useRef, useState } from "react";

interface TechItem {
  name: string;
  src: string;
  darkInvert?: boolean;
}

const TECH_STACK: TechItem[] = [
  { name: "TypeScript", src: "https://cdn.simpleicons.org/typescript" },
  { name: "JavaScript", src: "https://cdn.simpleicons.org/javascript" },
  { name: "Java", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
  { name: "Python", src: "https://cdn.simpleicons.org/python" },
  { name: "Node.js", src: "https://cdn.simpleicons.org/nodedotjs" },
  { name: "Express", src: "https://cdn.simpleicons.org/express/white", darkInvert: true },
  { name: "React", src: "https://cdn.simpleicons.org/react" },
  { name: "Next.js", src: "https://cdn.simpleicons.org/nextdotjs/white", darkInvert: true },
  { name: "Tailwind CSS", src: "https://cdn.simpleicons.org/tailwindcss" },
  { name: "MongoDB", src: "https://cdn.simpleicons.org/mongodb" },
  { name: "MySQL", src: "https://cdn.simpleicons.org/mysql" },
  { name: "Git", src: "https://cdn.simpleicons.org/git" },
  { name: "GitHub", src: "https://cdn.simpleicons.org/github/white", darkInvert: true },
  { name: "Docker", src: "https://cdn.simpleicons.org/docker" },
  { name: "Apache Kafka", src: "https://cdn.simpleicons.org/apachekafka/white", darkInvert: true },
  { name: "Figma", src: "https://cdn.simpleicons.org/figma" },
  { name: "AWS", src: "https://img.icons8.com/color/48/amazon-web-services.png" },
  { name: "Azure", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg" },
  { name: "Postman", src: "https://cdn.simpleicons.org/postman" },
  { name: "NGINX", src: "https://cdn.simpleicons.org/nginx" },
  { name: "Socket.io", src: "https://cdn.simpleicons.org/socketdotio/white", darkInvert: true },
  { name: "Cursor", src: "https://cdn.simpleicons.org/cursor/white", darkInvert: true },
  { name: "Claude", src: "https://cdn.simpleicons.org/claude" },
  { name: "Antigravity", src: "https://antigravity.google/assets/image/antigravity-logo.png" },
];

export default function TechStack() {
  const [activeTech, setActiveTech] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: PointerEvent) => {
      if (gridRef.current && !gridRef.current.contains(e.target as Node)) {
        setActiveTech(null);
      }
    };
    document.addEventListener("pointerdown", handleOutside);
    return () => document.removeEventListener("pointerdown", handleOutside);
  }, []);

  return (
    <section className="tech-stack-section">
      <h2 className="section-title">TECH STACK</h2>
      <div className="tech-grid" ref={gridRef}>
        {TECH_STACK.map((tech) => {
          const isActive = activeTech === tech.name;
          return (
            <button
              key={tech.name}
              type="button"
              className={`tech-item ${isActive ? "is-active" : ""}`}
              onClick={() => setActiveTech(isActive ? null : tech.name)}
              aria-label={tech.name}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={tech.src}
                alt={tech.name}
                className={`tech-icon-img ${tech.darkInvert ? "dark-invert" : ""}`}
              />
              <span className="tech-tooltip" role="tooltip">
                {tech.name}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
