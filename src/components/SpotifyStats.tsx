"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface SpotifyData {
  isPlaying?: boolean;
  title?: string;
  artist?: string;
  album?: string;
  albumImageUrl?: string;
  songUrl?: string;
}

export default function SpotifyStats() {
  const [spotifyData, setSpotifyData] = useState<SpotifyData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/spotify")
      .then((res) => res.json())
      .then((data) => {
        setSpotifyData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const hasTrack = Boolean(spotifyData?.title && spotifyData.title !== "Not Listening");

  return (
    <div className="spotify-card">
      <div className="spotify-header">
        <div className="spotify-title-group">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#1DB954" aria-hidden="true">
            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.24 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.6.18-1.2.72-1.381 4.26-1.261 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
          </svg>
          <span className="spotify-header-title">
            {spotifyData?.isPlaying ? "Currently Playing" : "Last Played"}
          </span>
        </div>
        {hasTrack && spotifyData?.songUrl && (
          <a
            href={spotifyData.songUrl}
            target="_blank"
            rel="noreferrer"
            className="spotify-profile-link"
          >
            Spotify ↗
          </a>
        )}
      </div>

      {loading ? (
        <div className="spotify-featured">
          <div className="spotify-cover-skeleton" />
          <div className="letterboxd-info-skeleton">
            <div className="skeleton-text-short" style={{ width: "120px" }} />
            <div className="skeleton-text-long" style={{ width: "90px", marginTop: "8px" }} />
          </div>
        </div>
      ) : hasTrack ? (
        <div className="spotify-featured">
          {spotifyData?.albumImageUrl && (
            <a
              href={spotifyData.songUrl || "#"}
              target="_blank"
              rel="noreferrer"
              className="spotify-cover-link"
            >
              <Image
                src={spotifyData.albumImageUrl}
                width={68}
                height={68}
                alt={spotifyData.title || "Album cover"}
                className="spotify-cover-img"
              />
            </a>
          )}
          <div className="spotify-details">
            <a
              href={spotifyData?.songUrl || "#"}
              target="_blank"
              rel="noreferrer"
              className="spotify-track-title"
            >
              {spotifyData?.title}
            </a>
            <span className="spotify-track-artist">{spotifyData?.artist}</span>
          </div>
        </div>
      ) : (
        <div className="spotify-empty">Not Listening</div>
      )}
    </div>
  );
}
