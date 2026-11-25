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
      <div className="letterboxd-card letterboxd-skeleton">
        <div className="letterboxd-header">
          <div className="letterboxd-title-group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://a.ltrbxd.com/logos/letterboxd-decal-dots-pos-rgb.svg"
              alt="Letterboxd"
              height="14"
              style={{ width: "auto", height: "14px", display: "block" }}
            />
            <span className="letterboxd-header-title">Letterboxd</span>
          </div>
        </div>
        <div className="letterboxd-body">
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
    <div className="letterboxd-card">
      <div className="letterboxd-header">
        <div className="letterboxd-title-group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://a.ltrbxd.com/logos/letterboxd-decal-dots-pos-rgb.svg"
            alt="Letterboxd"
            height="18"
            style={{ width: "auto", height: "18px", display: "block" }}
          />
          <span className="letterboxd-header-title">Recently Watched</span>
        </div>
        <a
          href={profileUrl}
          target="_blank"
          rel="noreferrer"
          className="letterboxd-profile-link"
          aria-label="View Letterboxd Profile"
        >
          rajesh_nambi ↗
        </a>
      </div>

      <div className="letterboxd-body">
        {/* Main Latest Movie (Ordered by Watched on date) */}
        <div className="letterboxd-featured">
          {latest.posterUrl && (
            <a
              href={latest.link}
              target="_blank"
              rel="noreferrer"
              className="letterboxd-poster-link"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={latest.posterUrl}
                alt={`${latest.title} poster`}
                className="letterboxd-poster-img"
                draggable={false}
              />
            </a>
          )}

          <div className="letterboxd-details">
            <div className="letterboxd-film-head">
              <a
                href={latest.link}
                target="_blank"
                rel="noreferrer"
                className="letterboxd-film-title"
              >
                {latest.title}
              </a>
              {latest.year && (
                <span className="letterboxd-film-year">({latest.year})</span>
              )}
              {latest.isRewatch && (
                <span className="letterboxd-rewatch-tag" title="Rewatched">
                  🔄
                </span>
              )}
            </div>

            {latest.stars && (
              <div className="letterboxd-rating">
                <span className="letterboxd-stars">{latest.stars}</span>
                {latest.rating && (
                  <span className="letterboxd-rating-num">{latest.rating}/5</span>
                )}
              </div>
            )}

            <div className="letterboxd-date">
              Watched on <strong>{formatWatchedDate(latest.watchedDate)}</strong>
            </div>

            {latest.review && (
              <p className="letterboxd-review">
                &ldquo;{latest.review}&rdquo;
              </p>
            )}
          </div>
        </div>

        {/* Small row of other recent watches ordered by watched date */}
        {recent.length > 1 && (
          <div className="letterboxd-recent-strip">
            <span className="letterboxd-strip-label">Previous watches:</span>
            <div className="letterboxd-strip-posters">
              {recent.slice(1, 6).map((film) => (
                <a
                  key={film.id}
                  href={film.link}
                  target="_blank"
                  rel="noreferrer"
                  title={`${film.title} (${film.year}) • Watched on ${formatWatchedDate(film.watchedDate)}${film.stars ? " • " + film.stars : ""}`}
                  className="letterboxd-mini-poster"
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
                  {film.stars && (
                    <span className="letterboxd-mini-stars">{film.stars}</span>
                  )}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
