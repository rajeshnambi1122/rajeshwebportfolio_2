"use client";

import { useEffect, useRef, useState } from "react";

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  fileUrl: string;
}

const CERTIFICATES: Certificate[] = [
  {
    id: "bootdev-docker",
    title: "Learn Docker",
    issuer: "Boot.dev",
    date: "Sep 2026",
    image: "/bootdev_certificate.png",
    fileUrl: "/bootdev_certificate.png",
  },
  {
    id: "bootdev-sql",
    title: "Learn SQL",
    issuer: "Boot.dev",
    date: "Sep 2026",
    image: "/bootdev_certificate (1).png",
    fileUrl: "/bootdev_certificate (1).png",
  },
  {
    id: "scrimba-react",
    title: "Advanced React",
    issuer: "Scrimba",
    date: "Jun 2026",
    image: "/scrimba_cert.png",
    fileUrl: "/scrimba_cert.pdf",
  },
  {
    id: "bootdev-python",
    title: "Introduction to Python Course",
    issuer: "Boot.dev",
    date: "Sep 2025",
    image: "/bootdev_certificate (2).png",
    fileUrl: "/bootdev_certificate (2).png",
  },
  {
    id: "udemy-webdev",
    title: "The Complete 2024 Web Development Bootcamp",
    issuer: "Udemy",
    date: "Jul 2024",
    image: "/Udemy Cert.jpg",
    fileUrl: "/Udemy Cert.jpg",
  },
];

export default function CertificatesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>(".cert-card");
    const step = firstCard ? firstCard.offsetWidth + 16 : 320;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>(".cert-card");
    const step = firstCard ? firstCard.offsetWidth + 16 : 320;
    const idx = Math.round(el.scrollLeft / step);
    setActiveIndex(Math.min(CERTIFICATES.length - 1, Math.max(0, idx)));
  };

  return (
    <div className="cert-section">
      <div className="cert-header">
        <h3 className="cert-heading">Certificates</h3>
        <div className="cert-controls">
          <button
            type="button"
            className="cert-nav-btn"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous certificate"
          >
            ‹
          </button>
          <button
            type="button"
            className="cert-nav-btn"
            onClick={() => scrollByCard(1)}
            aria-label="Next certificate"
          >
            ›
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="cert-track"
        onScroll={handleScroll}
        role="region"
        aria-label="Certificates carousel"
      >
        {CERTIFICATES.map((cert) => (
          <button
            key={cert.id}
            type="button"
            className="cert-card"
            onClick={() => setSelectedCert(cert)}
          >
            <div className="cert-thumb">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cert.image} alt={`${cert.title} certificate`} loading="lazy" />
            </div>
            <div className="cert-meta">
              <span className="cert-title">{cert.title}</span>
              <span className="cert-issuer">
                {cert.issuer} · {cert.date}
              </span>
            </div>
          </button>
        ))}
      </div>

      <div className="cert-dots" aria-hidden="true">
        {CERTIFICATES.map((cert, i) => (
          <span
            key={cert.id}
            className={`cert-dot ${i === activeIndex ? "active" : ""}`}
          />
        ))}
      </div>

      {selectedCert && (
        <div
          className="cert-modal-backdrop"
          onClick={() => setSelectedCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
        >
          <div className="cert-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cert-modal-top">
              <div>
                <h4 className="cert-modal-title">{selectedCert.title}</h4>
                <span className="cert-modal-sub">
                  {selectedCert.issuer} · {selectedCert.date}
                </span>
              </div>
              <div className="cert-modal-actions">
                <a
                  href={selectedCert.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cert-modal-link"
                >
                  Open ↗
                </a>
                <button
                  type="button"
                  className="cert-modal-close"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="cert-modal-img-wrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={selectedCert.image} alt={selectedCert.title} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
