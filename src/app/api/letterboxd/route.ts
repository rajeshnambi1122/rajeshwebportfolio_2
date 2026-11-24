import { NextResponse } from "next/server";


interface LetterboxdMovie {
  id: string;
  title: string;
  year: string;
  rating: number | null;
  stars: string;
  link: string;
  posterUrl: string | null;
  watchedDate: string;
  pubDate: string;
  review?: string;
  isRewatch: boolean;
}

function ratingToStars(rating: number | null): string {
  if (!rating) return "";
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 !== 0;
  return "★".repeat(fullStars) + (hasHalf ? "½" : "");
}

export async function GET() {
  try {
    const res = await fetch("https://letterboxd.com/rajesh_nambi/rss/", {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)",
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch Letterboxd feed" },
        { status: res.status }
      );
    }

    const xml = await res.text();
    const items: LetterboxdMovie[] = [];

    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    let match;

    while ((match = itemRegex.exec(xml)) !== null) {
      const itemContent = match[1];

      const filmTitleMatch = itemContent.match(/<letterboxd:filmTitle>([\s\S]*?)<\/letterboxd:filmTitle>/);
      const filmYearMatch = itemContent.match(/<letterboxd:filmYear>([\s\S]*?)<\/letterboxd:filmYear>/);
      const ratingMatch = itemContent.match(/<letterboxd:memberRating>([\s\S]*?)<\/letterboxd:memberRating>/);
      const linkMatch = itemContent.match(/<link>([\s\S]*?)<\/link>/);
      const watchedDateMatch = itemContent.match(/<letterboxd:watchedDate>([\s\S]*?)<\/letterboxd:watchedDate>/);
      const pubDateMatch = itemContent.match(/<pubDate>([\s\S]*?)<\/pubDate>/);
      const rewatchMatch = itemContent.match(/<letterboxd:rewatch>([\s\S]*?)<\/letterboxd:rewatch>/);
      const descMatch = itemContent.match(/<description><!\[CDATA\[([\s\S]*?)\]\]><\/description>/);

      const title = filmTitleMatch ? filmTitleMatch[1].trim() : "";
      const year = filmYearMatch ? filmYearMatch[1].trim() : "";
      const rating = ratingMatch ? parseFloat(ratingMatch[1].trim()) : null;
      const link = linkMatch ? linkMatch[1].trim() : "https://letterboxd.com/rajesh_nambi/";
      const watchedDate = watchedDateMatch ? watchedDateMatch[1].trim() : "";
      const pubDate = pubDateMatch ? pubDateMatch[1].trim() : "";
      const isRewatch = rewatchMatch ? rewatchMatch[1].trim().toLowerCase() === "yes" : false;

      let posterUrl: string | null = null;
      let review: string | undefined = undefined;

      if (descMatch) {
        const descHtml = descMatch[1];
        const imgMatch = descHtml.match(/<img[^>]+src="([^">]+)"/);
        if (imgMatch) {
          posterUrl = imgMatch[1];
        }

        const paragraphs = descHtml.match(/<p>([\s\S]*?)<\/p>/g);
        if (paragraphs && paragraphs.length > 1) {
          const textP = paragraphs.find((p) => !p.includes("<img"));
          if (textP) {
            review = textP.replace(/<\/?p>/g, "").trim();
          }
        }
      }

      if (title) {
        items.push({
          id: link,
          title,
          year,
          rating,
          stars: ratingToStars(rating),
          link,
          posterUrl,
          watchedDate,
          pubDate,
          review,
          isRewatch,
        });
      }
    }

    // Sort strictly by Watched on date (descending, newest first)
    items.sort((a, b) => {
      const timeA = a.watchedDate
        ? new Date(`${a.watchedDate}T00:00:00Z`).getTime()
        : new Date(a.pubDate).getTime();
      const timeB = b.watchedDate
        ? new Date(`${b.watchedDate}T00:00:00Z`).getTime()
        : new Date(b.pubDate).getTime();
      return timeB - timeA;
    });

    return NextResponse.json({
      username: "rajesh_nambi",
      profileUrl: "https://letterboxd.com/rajesh_nambi/",
      latest: items[0] || null,
      recent: items.slice(0, 10),
    });
  } catch (err: any) {
    console.error("Letterboxd API Error:", err);
    return NextResponse.json(
      { error: "Error fetching Letterboxd data" },
      { status: 500 }
    );
  }
}
