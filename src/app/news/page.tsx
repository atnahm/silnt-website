"use client";

import { useEffect, useState } from "react";
import { collection, query, orderBy, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface NewsArticle {
  id: string;
  title: string;
  headline: string;
  content: string;
  imageUrl?: string;
  timestamp: any;
}

export default function NewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNews() {
      try {
        if (!db) return;
        const q = query(collection(db, "news"), orderBy("timestamp", "desc"));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as NewsArticle[];
        setArticles(data);
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchNews();
  }, []);

  return (
    <>
      <Header />
      <main className="flex-grow flex flex-col relative min-h-screen pt-40 pb-24 px-margin-mobile md:px-margin-desktop bg-black">
        <div className="relative max-w-4xl mx-auto w-full flex flex-col z-10">
          <p className="font-label-sm text-[11px] uppercase tracking-[0.3em] text-white/40 mb-4">Latest Updates</p>
          <h1 className="font-display-lg text-[36px] md:text-[56px] font-medium tracking-tight text-white mb-16 leading-[1.1]">
            Product News & Architecture Releases
          </h1>

          <div className="flex flex-col gap-16">
            {loading ? (
              <div className="text-white/40 font-body-md animate-pulse">Synchronizing feed...</div>
            ) : articles.length === 0 ? (
              <div className="text-white/40 font-body-md">No updates available at this time.</div>
            ) : (
              articles.map((article) => (
                <article key={article.id} className="border-t border-white/[0.06] pt-8 flex flex-col md:flex-row gap-8">
                  <div className="md:w-1/4 shrink-0">
                    <p className="font-label-sm text-[11px] text-white/40 uppercase tracking-[0.15em]">
                      {article.timestamp?.toDate ? article.timestamp.toDate().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Just now'}
                    </p>
                  </div>
                  <div className="md:w-3/4 flex flex-col">
                    <h2 className="font-headline-md text-[24px] md:text-[32px] text-white mb-6 leading-[1.2]">
                      {article.title}
                    </h2>
                    {article.imageUrl && (
                      <div className="mb-6 w-full max-h-[400px] overflow-hidden rounded-sm border border-white/10">
                        <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="font-body-md text-[16px] text-white/60 leading-relaxed whitespace-pre-wrap">
                      {article.content}
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
