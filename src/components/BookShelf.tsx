"use client";

import React, { useRef } from "react";

interface BookData {
  id: string;
  title: string;
  author: string;
  coverImage: string;
}

const BOOKS: BookData[] = [
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    coverImage: "/books/covers/atomic-habits.jpg",
  },
  {
    id: "monk-ferrari",
    title: "The Monk Who Sold His Ferrari",
    author: "Robin Sharma",
    coverImage: "/books/covers/monk-ferrari.jpg",
  },
  {
    id: "subconscious-mind",
    title: "The Power of Your Subconscious Mind",
    author: "Dr. Joseph Murphy",
    coverImage: "/books/covers/subconscious-mind.jpg",
  },
  {
    id: "the-prophet",
    title: "The Prophet",
    author: "Kahlil Gibran",
    coverImage: "/books/covers/the-prophet.jpg",
  },
  {
    id: "verity",
    title: "Verity",
    author: "Colleen Hoover",
    coverImage: "/books/covers/verity.jpg",
  },
  {
    id: "almanack-naval",
    title: "The Almanack of Naval Ravikant",
    author: "Eric Jorgenson",
    coverImage: "/books/covers/almanack-naval.jpg",
  },
  {
    id: "mans-search-for-meaning",
    title: "Man's Search for Meaning",
    author: "Viktor E. Frankl",
    coverImage: "/books/covers/mans-search-for-meaning.jpg",
  },
  {
    id: "the-alchemist",
    title: "The Alchemist",
    author: "Paulo Coelho",
    coverImage: "/books/covers/the-alchemist.jpg",
  },
  {
    id: "the-compound-effect",
    title: "The Compound Effect",
    author: "Darren Hardy",
    coverImage: "/books/covers/the-compound-effect.jpg",
  },
  {
    id: "the-miracle-morning",
    title: "The Miracle Morning",
    author: "Hal Elrod",
    coverImage: "/books/covers/the-miracle-morning.jpg",
  },
  {
    id: "essentialism",
    title: "Essentialism",
    author: "Greg McKeown",
    coverImage: "/books/covers/essentialism.jpg",
  },
];

export default function BookShelf() {
  const rowRef = useRef<HTMLDivElement>(null);

  const scrollShelf = (direction: -1 | 1) => {
    if (!rowRef.current) return;
    rowRef.current.scrollBy({ left: direction * 260, behavior: "smooth" });
  };

  return (
    <div className="bookshelf-container">
      <div className="bookshelf-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div className="bookshelf-title-group">
          <h3 className="bookshelf-title">Books I&apos;ve Read</h3>
        </div>
        <div className="cert-controls">
          <button
            type="button"
            className="cert-nav-btn"
            onClick={() => scrollShelf(-1)}
            aria-label="Scroll bookshelf left"
          >
            ‹
          </button>
          <button
            type="button"
            className="cert-nav-btn"
            onClick={() => scrollShelf(1)}
            aria-label="Scroll bookshelf right"
          >
            ›
          </button>
        </div>
      </div>

      {/* Realistic Wooden Shelf Showcase */}
      <div className="bookshelf-cabinet">
        <div ref={rowRef} className="bookshelf-row covers-row">
          {BOOKS.map((book) => (
            <div
              key={book.id}
              className="shelf-book-cover-card"
              aria-label={`${book.title} by ${book.author}`}
            >
              {/* 3D Book Object */}
              <div className="book-3d-wrapper">
                {/* Spine Crease / Hinge Shadow along the left edge */}
                <div className="book-left-crease" />

                {/* Real Book Front Cover Image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={book.coverImage}
                  alt={`${book.title} cover`}
                  className="book-front-cover-img"
                  draggable={false}
                />

                {/* Book Thickness & Edge Lighting */}
                <div className="book-page-trim" />
                <div className="book-cover-glare" />
              </div>

              {/* Subtle Book Title & Author Tag below the cover */}
              <div className="book-cover-label">
                <span className="book-label-title">{book.title}</span>
                <span className="book-label-author">{book.author}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Thick Wood Shelf Plank */}
        <div className="shelf-plank">
          <div className="shelf-wood-highlight" />
          <div className="shelf-plank-edge" />
        </div>
      </div>
    </div>
  );
}
