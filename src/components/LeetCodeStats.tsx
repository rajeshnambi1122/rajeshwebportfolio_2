"use client";

import { useEffect, useState } from "react";

interface LeetCodeData {
  username: string;
  profileUrl: string;
  ranking: number | null;
  totalSolved: number;
  totalQuestions: number;
  easySolved: number;
  totalEasy: number;
  mediumSolved: number;
  totalMedium: number;
  hardSolved: number;
  totalHard: number;
}

export default function LeetCodeStats() {
  const [data, setData] = useState<LeetCodeData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/leetcode")
      .then((res) => res.json())
      .then((resData) => {
        setData(resData);
        setLoading(false);
      })
      .catch((err) => {
        console.error("LeetCode fetch error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="leetcode-section">
        <div className="oss-header">
          <span className="oss-title">LeetCode</span>
        </div>
        <div className="leetcode-card oss-skeleton">
          <div className="skeleton-text-short" style={{ width: "60px" }} />
          <div className="skeleton-text-long" style={{ width: "180px" }} />
        </div>
      </div>
    );
  }

  if (!data) return null;

  const r = 25;
  const circumference = 2 * Math.PI * r;
  const arcLength = circumference * 0.75; // 270deg open-bottom LeetCode ring

  const activeSegments = [
    { key: "easy", count: data.easySolved, color: "#00b8a3" },
    { key: "medium", count: data.mediumSolved, color: "#ffc01e" },
    { key: "hard", count: data.hardSolved, color: "#ff375f" },
  ].filter((s) => s.count > 0);

  const gap = activeSegments.length > 1 ? 6 : 0;
  const usableArc = Math.max(0, arcLength - gap * activeSegments.length);
  const totalSolved = data.totalSolved || 1;

  let currentOffset = 0;
  const ringSegments = activeSegments.map((seg) => {
    const length = Math.max(2, (seg.count / totalSolved) * usableArc);
    const offset = currentOffset;
    currentOffset += length + gap;
    return { ...seg, length, offset };
  });

  return (
    <div className="leetcode-section">
      <div className="oss-header" style={{ justifyContent: "space-between" }}>
        <div className="leetcode-header-left">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://leetcode.com/static/images/LeetCode_logo_rvs.png"
            alt="LeetCode"
            width="16"
            height="16"
            style={{ objectFit: "contain" }}
          />
          <span className="oss-title">LeetCode</span>
        </div>
        <a
          href={data.profileUrl}
          target="_blank"
          rel="noreferrer"
          className="leetcode-profile-link"
        >
          {data.username} ↗
        </a>
      </div>

      <a
        href={data.profileUrl}
        target="_blank"
        rel="noreferrer"
        className="leetcode-card"
      >
        <div className="leetcode-left">
          <div className="leetcode-ring" aria-label={`${data.totalSolved} problems solved`}>
            <svg width="64" height="64" viewBox="0 0 64 64">
              <circle
                cx="32"
                cy="32"
                r={r}
                fill="none"
                stroke="var(--border-color)"
                strokeWidth="4.5"
                strokeDasharray={`${arcLength} ${circumference}`}
                strokeLinecap="round"
                transform="rotate(135 32 32)"
              />
              {ringSegments.map((seg) => (
                <circle
                  key={seg.key}
                  cx="32"
                  cy="32"
                  r={r}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth="4.5"
                  strokeDasharray={`${seg.length} ${circumference}`}
                  strokeDashoffset={-seg.offset}
                  strokeLinecap="round"
                  transform="rotate(135 32 32)"
                />
              ))}
            </svg>
            <div className="leetcode-ring-center">
              <span className="leetcode-ring-num">{data.totalSolved}</span>
              <span className="leetcode-ring-label">solved</span>
            </div>
          </div>

          <div className="leetcode-diffs">
            <span className="lc-diff">
              <span className="lc-dot easy" aria-hidden="true" />
              <span className="lc-name">Easy</span>
              <span className="lc-val">
                <strong>{data.easySolved}</strong>/{data.totalEasy}
              </span>
            </span>
            <span className="lc-diff">
              <span className="lc-dot medium" aria-hidden="true" />
              <span className="lc-name">Med</span>
              <span className="lc-val">
                <strong>{data.mediumSolved}</strong>/{data.totalMedium}
              </span>
            </span>
            <span className="lc-diff">
              <span className="lc-dot hard" aria-hidden="true" />
              <span className="lc-name">Hard</span>
              <span className="lc-val">
                <strong>{data.hardSolved}</strong>/{data.totalHard}
              </span>
            </span>
          </div>
        </div>

      </a>
    </div>
  );
}
