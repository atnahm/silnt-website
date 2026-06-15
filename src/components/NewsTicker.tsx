"use client";

import { useEffect, useState } from "react";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Link from "next/link";

interface NewsItem {
  id: string;
  headline: string;
  timestamp: any;
}

export default function NewsTicker() {
  const [headlines, setHeadlines] = useState<NewsItem[]>([]);

  useEffect(() => {
    async function fetchHeadlines() {
      try {
        if (!db) return;
        const q = query(collection(db, "news"), orderBy("timestamp", "desc"), limit(5));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          headline: doc.data().headline || doc.data().title,
          timestamp: doc.data().timestamp
        })) as NewsItem[];
        setHeadlines(data);
      } catch (error) {
        console.error("Error fetching news for ticker:", error);
      }
    }
    fetchHeadlines();
  }, []);

  // Duplicate items to ensure smooth infinite scrolling
  const scrollItems = [...headlines, ...headlines];

  if (headlines.length === 0) return null;

  return (
    <div className="w-full bg-white text-black overflow-hidden relative h-8 flex items-center border-b border-black">
      <div className="flex w-max animate-marquee hover:cursor-pointer">
        {scrollItems.map((item, idx) => (
          <div key={`${item.id}-${idx}`} className="flex items-center whitespace-nowrap">
            <Link href="/news" className="font-label-sm text-[10px] uppercase tracking-[0.1em] px-8 hover:underline">
              {item.headline}
            </Link>
            <span className="text-[10px] opacity-30">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
