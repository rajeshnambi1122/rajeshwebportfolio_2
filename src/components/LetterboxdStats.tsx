"use client";

import { useEffect, useState } from "react";

interface LetterboxdMovie {
  id: string;
  title: string;
  year: string;
  rating: number | null;
  stars: string;
  link: string;
  posterUrl: string | null;
  watchedDate: string;
  pubDate?: string;
  review?: string;
  isRewatch: boolean;
}

interface LetterboxdData {
  username: string;
  profileUrl: string;
  latest: LetterboxdMovie | null;
  recent: LetterboxdMovie[];
}

function formatWatchedDate(dateStr?: string): string {
  if (!dateStr) return "Recently";
  const parts = dateStr.split("-").map(Number);
  if (parts.length === 3 && !parts.some(isNaN)) {
    const [year, month, day] = parts;
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }
  return dateStr;
}

export default function LetterboxdStats() {
  const [data, setData] = useState<LetterboxdData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/letterboxd")
      .then((res) => res.json())
      .then((resData) => {
        if (!resData.error) {
          setData(resData);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Letterboxd fetch error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="letterboxd-section">
        <div className="oss-header">
          <span className="oss-title">Letterboxd</span>
        </div>
        <div className="letterboxd-card oss-skeleton">
          <div className="letterboxd-poster-skeleton" />
          <div className="letterboxd-info-skeleton">
            <div className="skeleton-text-short" style={{ width: "120px" }} />
            <div className="skeleton-text-long" style={{ width: "180px", marginTop: "8px" }} />
          </div>
        </div>
      </div>
    );
  }

  if (!data || !data.latest) {
    return null;
  }

  const { latest, recent, profileUrl } = data;

  return (
    <div className="letterboxd-section">
      <div className="oss-header" style={{ justifyContent: "space-between" }}>
        <div className="letterboxd-title-group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://a.ltrbxd.com/logos/letterboxd-decal-dots-pos-rgb.svg"
            alt="Letterboxd"
            height="14"
            style={{ width: "auto", height: "14px", display: "block" }}
          />
          <span className="oss-title">Letterboxd</span>
        </div>
        <a
          href={profileUrl}
          target="_blank"
          rel="noreferrer"
          className="letterboxd-profile-link"
          aria-label="View Letterboxd Profile"
        >
          {data.username} ↗
        </a>
      </div>

      {/* Latest Watched */}
      <a
        href={latest.link}
        target="_blank"
        rel="noreferrer"
        className="letterboxd-card"
      >
        {latest.posterUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={latest.posterUrl}
            alt={`${latest.title} poster`}
            className="letterboxd-poster-img"
            draggable={false}
          />
        )}

        <div className="letterboxd-details">
          <div className="letterboxd-film-head">
            <span className="letterboxd-film-title">{latest.title}</span>
            {latest.year && (
              <span className="letterboxd-film-year">{latest.year}</span>
            )}
          </div>

          <div className="letterboxd-meta-row">
            {latest.stars && (
              <span className="letterboxd-stars">{latest.stars}</span>
            )}
            <span className="letterboxd-date">
              {formatWatchedDate(latest.watchedDate)}
            </span>
            {latest.isRewatch && (
              <span className="letterboxd-rewatch">rewatch</span>
            )}
          </div>

          {latest.review && (
            <p className="letterboxd-review">{latest.review}</p>
          )}
        </div>
      </a>

      {/* Previous watches */}
      {recent.length > 1 && (
        <div className="letterboxd-recent-list">
          {recent.slice(1, 5).map((film) => (
            <a
              key={film.id}
              href={film.link}
              target="_blank"
              rel="noreferrer"
              className="letterboxd-recent-item"
            >
              {film.posterUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={film.posterUrl}
                  alt={film.title}
                  className="letterboxd-mini-img"
                  draggable={false}
                />
              ) : (
                <span className="letterboxd-mini-placeholder">{film.title[0]}</span>
              )}
              <span className="letterboxd-recent-title">
                {film.title}
                {film.year && <span className="letterboxd-recent-year"> {film.year}</span>}
              </span>
              {film.stars && (
                <span className="letterboxd-recent-stars">{film.stars}</span>
              )}
              <span className="letterboxd-recent-date">
                {formatWatchedDate(film.watchedDate)}
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
