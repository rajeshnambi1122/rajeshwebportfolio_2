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
        <div className="leetcode-card leetcode-skeleton">
          <div className="skeleton-text-short" style={{ width: "100px" }} />
          <div className="skeleton-text-long" style={{ width: "100%", marginTop: "8px" }} />
        </div>
      </div>
    );
  }

  if (!data) return null;

  const total = data.totalSolved || 1;
  const easyPct = (data.easySolved / total) * 100;
  const mediumPct = (data.mediumSolved / total) * 100;
  const hardPct = (data.hardSolved / total) * 100;

  return (
    <div className="leetcode-section">
      <div className="oss-header">
        <div className="leetcode-header-left">
          {/* Official LeetCode Icon */}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#FFA116" aria-hidden="true">
            <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 4.818 3.868 5.861 5.861 0 0 0 3.682-1.009l1.49-1.341a1.242 1.242 0 0 0 .241-1.637 1.272 1.272 0 0 0-1.745-.259l-1.464 1.319a3.36 3.36 0 0 1-2.09.58 3.48 3.48 0 0 1-2.833-2.28 3.42 3.42 0 0 1-.22-.61 3.23 3.23 0 0 1-.035-1.385 3.33 3.33 0 0 1 .728-1.285l3.864-4.137 4.542-4.86a.916.916 0 0 1 .71-.328c.28 0 .543.12.72.332l5.808 6.22a.917.917 0 0 1 0 1.258l-5.808 6.22a.916.916 0 0 1-.72.332.916.916 0 0 1-.71-.328 1.242 1.242 0 0 0-1.745-.259 1.242 1.242 0 0 0-.241 1.637l1.49 1.341a3.36 3.36 0 0 0 2.09.58 3.48 3.48 0 0 0 2.833-2.28c.1-.19.18-.39.22-.61.02-.45.03-.92.035-1.385a3.33 3.33 0 0 0-.728-1.285l-4.542-4.86-5.808-6.22A1.374 1.374 0 0 0 13.483 0z" />
          </svg>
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
        <div className="leetcode-top-row">
          <div className="leetcode-solved-stat">
            <span className="leetcode-solved-number">{data.totalSolved}</span>
            <span className="leetcode-solved-label">Problems Solved</span>
          </div>
          {data.ranking && (
            <div className="leetcode-rank-badge">
              <span>Rank #{data.ranking.toLocaleString()}</span>
            </div>
          )}
        </div>

        {/* Multi-segmented colored progress bar */}
        <div className="leetcode-progress-bar" role="progressbar" aria-label="LeetCode Solved Breakdown">
          {data.easySolved > 0 && (
            <div
              className="leetcode-bar-easy"
              style={{ width: `${easyPct}%` }}
              title={`Easy: ${data.easySolved}`}
            />
          )}
          {data.mediumSolved > 0 && (
            <div
              className="leetcode-bar-medium"
              style={{ width: `${mediumPct}%` }}
              title={`Medium: ${data.mediumSolved}`}
            />
          )}
          {data.hardSolved > 0 && (
            <div
              className="leetcode-bar-hard"
              style={{ width: `${hardPct}%` }}
              title={`Hard: ${data.hardSolved}`}
            />
          )}
        </div>

        {/* Breakdown counters */}
        <div className="leetcode-diff-row">
          <div className="leetcode-diff-col diff-easy">
            <span className="diff-name">Easy</span>
            <span className="diff-count">
              <strong>{data.easySolved}</strong>
              <small>/{data.totalEasy}</small>
            </span>
          </div>

          <div className="leetcode-diff-col diff-medium">
            <span className="diff-name">Medium</span>
            <span className="diff-count">
              <strong>{data.mediumSolved}</strong>
              <small>/{data.totalMedium}</small>
            </span>
          </div>

          <div className="leetcode-diff-col diff-hard">
            <span className="diff-name">Hard</span>
            <span className="diff-count">
              <strong>{data.hardSolved}</strong>
              <small>/{data.totalHard}</small>
            </span>
          </div>
        </div>
      </a>
    </div>
  );
}
