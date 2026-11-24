import { NextResponse } from "next/server";

const LEETCODE_USERNAME = "Jrjp0REPdl";

const GRAPHQL_QUERY = `
query getUserProfile($username: String!) {
  allQuestionsCount {
    difficulty
    count
  }
  matchedUser(username: $username) {
    username
    profile {
      ranking
      reputation
    }
    submitStatsGlobal {
      acSubmissionNum {
        difficulty
        count
      }
    }
  }
}
`;

export async function GET() {
  try {
    const res = await fetch("https://leetcode.com/graphql/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)",
        Referer: "https://leetcode.com/",
      },
      body: JSON.stringify({
        query: GRAPHQL_QUERY,
        variables: { username: LEETCODE_USERNAME },
      }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error(`LeetCode API returned ${res.status}`);
    }

    const data = await res.json();
    const matchedUser = data?.data?.matchedUser;
    const allQuestions = data?.data?.allQuestionsCount || [];

    if (!matchedUser) {
      throw new Error("User not found");
    }

    const acSubmissions = matchedUser.submitStatsGlobal?.acSubmissionNum || [];

    const totalQuestions = allQuestions.find((q: any) => q.difficulty === "All")?.count || 4100;
    const totalEasy = allQuestions.find((q: any) => q.difficulty === "Easy")?.count || 970;
    const totalMedium = allQuestions.find((q: any) => q.difficulty === "Medium")?.count || 2150;
    const totalHard = allQuestions.find((q: any) => q.difficulty === "Hard")?.count || 990;

    const totalSolved = acSubmissions.find((s: any) => s.difficulty === "All")?.count || 0;
    const easySolved = acSubmissions.find((s: any) => s.difficulty === "Easy")?.count || 0;
    const mediumSolved = acSubmissions.find((s: any) => s.difficulty === "Medium")?.count || 0;
    const hardSolved = acSubmissions.find((s: any) => s.difficulty === "Hard")?.count || 0;

    return NextResponse.json({
      username: LEETCODE_USERNAME,
      profileUrl: `https://leetcode.com/u/${LEETCODE_USERNAME}/`,
      ranking: matchedUser.profile?.ranking || null,
      totalSolved,
      totalQuestions,
      easySolved,
      totalEasy,
      mediumSolved,
      totalMedium,
      hardSolved,
      totalHard,
    });
  } catch (error) {
    console.error("LeetCode API Error:", error);
    // Return cached fallback so the UI never breaks
    return NextResponse.json({
      username: LEETCODE_USERNAME,
      profileUrl: `https://leetcode.com/u/${LEETCODE_USERNAME}/`,
      ranking: 3647328,
      totalSolved: 32,
      totalQuestions: 4123,
      easySolved: 30,
      totalEasy: 978,
      mediumSolved: 2,
      totalMedium: 2152,
      hardSolved: 0,
      totalHard: 993,
    });
  }
}
