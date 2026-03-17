"use client";
import { useState } from "react";
import Image from "next/image";
import {
  TrendingUp, Flame, Eye, Clock, Star, Search, ArrowRight, Zap, Hash
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { news } from "@/lib/mock-data";
import Link from "next/link";

// Mô phỏng dữ liệu bài viết trending (ghép news + thêm dữ liệu trend)
const trendingTopics = [
  { tag: "#Bitcoin ETF", count: "12.4K bài viết", hot: true, color: "#f97316" },
  { tag: "#Ethereum Dencun", count: "8.2K bài viết", hot: true, color: "#8b5cf6" },
  { tag: "#Airdrop 2024", count: "6.7K bài viết", hot: false, color: "#00d4a1" },
  { tag: "#DeFi mùa mới", count: "5.1K bài viết", hot: false, color: "#3b82f6" },
  { tag: "#Solana", count: "4.9K bài viết", hot: false, color: "#00d4a1" },
  { tag: "#Memecoin", count: "9.3K bài viết", hot: true, color: "#ef4444" },
  { tag: "#Web3 Gaming", count: "3.2K bài viết", hot: false, color: "#f59e0b" },
  { tag: "#NFT thị trường", count: "2.8K bài viết", hot: false, color: "#e91e8c" },
];

// Xếp hạng bài viết trending với lượt xem tăng dần
const trendingArticles = [
  ...news,
].sort(() => Math.random() - 0.5); // shuffle for variety -- in prod usereal data

const categoryFilters = [
  { value: "All", label: "Tất cả" },
  { value: "Bitcoin", label: "Bitcoin" },
  { value: "Ethereum", label: "Ethereum" },
  { value: "DeFi", label: "DeFi" },
  { value: "Pháp lý", label: "Pháp lý" },
  { value: "Sàn giao dịch", label: "Sàn" },
  { value: "Gaming", label: "Gaming" },
];

const trendRankColors = ["#f59e0b", "#9ca3af", "#cd7c2f"];

export default function TrendingPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [saved, setSaved] = useState<number[]>([]);

  const toggleSave = (id: number) => {
    setSaved((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const filtered = news.filter((n) => {
    const matchSearch = n.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "All" || n.category === activeCategory;
    return matchSearch && matchCat;
  });

  const topArticle = news[3]; // featured trending article
  const restArticles = filtered.filter(a => a.id !== topArticle.id);

  return (
    <div className="grid-bg min-h-screen py-10 hero-gradient">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-red-500/20 text-sm text-red-400 mb-4">
            <Flame className="w-4 h-4" />
            Được đọc nhiều nhất hôm nay
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] text-white mb-3">
            Bài Viết Đang Thịnh Hành
          </h1>
          <p className="text-gray-400 max-w-2xl text-base leading-relaxed">
            Những bài viết được cộng đồng crypto đọc và chia sẻ nhiều nhất trong 24 giờ qua.
          </p>
        </div>

        {/* Trending Topics Bar */}
        <div className="mb-10">
          <h2 className="text-base font-semibold text-gray-300 mb-4 flex items-center gap-2">
            <Hash className="w-4 h-4 text-[#00d4a1]" />
            Chủ đề đang được quan tâm
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {trendingTopics.map((topic) => (
              <button
                key={topic.tag}
                onClick={() => {}}
                className="glass rounded-xl p-3 border border-white/5 card-hover text-left group"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-white group-hover:text-[#00d4a1] transition-colors">
                    {topic.tag}
                  </span>
                  {topic.hot && (
                    <span className="text-[10px] badge-red px-1.5 py-0.5 rounded-full font-bold">HOT</span>
                  )}
                </div>
                <p className="text-xs text-gray-500">{topic.count}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Top 3 trending - podium style */}
        <div className="mb-10">
          <h2 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#00d4a1]" />
            Top 3 Bài Viết Hôm Nay
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {news.slice(0, 3).map((article, idx) => (
              <div
                key={article.id}
                className={`glass rounded-2xl overflow-hidden card-hover border group flex flex-col ${
                  idx === 0 ? "border-[#f59e0b]/30 md:row-span-1" : "border-white/5"
                }`}
              >
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  {/* Rank badge */}
                  <div
                    className="absolute top-3 left-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-black"
                    style={{
                      background: idx < 3 ? trendRankColors[idx] : "#374151",
                      color: idx === 0 ? "#000" : "#fff",
                    }}
                  >
                    #{idx + 1}
                  </div>
                  {article.hot && (
                    <div className="absolute top-3 right-3">
                      <span className="badge-red px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1">
                        <Flame className="w-2.5 h-2.5" /> Hot
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <span className="badge-blue px-2 py-0.5 rounded-full text-[10px] font-medium self-start mb-2">
                    {article.category}
                  </span>
                  <h3 className="text-white font-semibold text-sm leading-snug line-clamp-2 group-hover:text-[#3b82f6] transition-colors flex-1">
                    {article.title}
                  </h3>
                  <div className="flex items-center justify-between text-xs text-gray-500 mt-3 pt-2 border-t border-white/5">
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{article.views}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{article.date}</span>
                    <span className="text-[#3b82f6]">{article.readTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-7">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <Input
              placeholder="Tìm kiếm bài viết..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-[#00d4a1]/50"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categoryFilters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveCategory(f.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === f.value
                    ? "bg-[#00d4a1] text-black"
                    : "glass border border-white/10 text-gray-400 hover:text-white"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* All Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((article, idx) => (
            <article
              key={article.id}
              className="glass rounded-2xl overflow-hidden card-hover border border-white/5 group flex flex-col"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="badge-blue px-2.5 py-1 rounded-full text-xs font-medium">{article.category}</span>
                  {article.hot && <span className="badge-red px-2.5 py-1 rounded-full text-xs font-medium">🔥</span>}
                </div>
                <button
                  onClick={() => toggleSave(article.id)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 flex items-center justify-center"
                >
                  <Star className={`w-4 h-4 ${saved.includes(article.id) ? "text-yellow-400 fill-yellow-400" : "text-white"}`} />
                </button>
                {/* Trending rank indicator */}
                <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 text-xs text-gray-300">
                  <TrendingUp className="w-3 h-3 text-[#00d4a1]" />
                  #{idx + 1} trending
                </div>
              </div>
              <div className="p-4 flex flex-col flex-1">
                <h3 className="text-white font-semibold text-sm leading-snug mb-2 line-clamp-2 group-hover:text-[#3b82f6] transition-colors flex-1">
                  {article.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed line-clamp-2 mb-3">{article.summary}</p>
                <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-white/5">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{article.date}</span>
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{article.views}</span>
                  </div>
                  <span className="text-[#3b82f6]">{article.readTime}</span>
                </div>
                <div className="flex gap-1.5 mt-3 flex-wrap">
                  {article.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded text-[10px] bg-white/5 text-gray-500 border border-white/10">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA to news page */}
        <div className="mt-10 text-center">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-[#00d4a1] to-cyan-400 text-black font-bold text-sm hover:opacity-90 transition-all hover:scale-105"
          >
            <Zap className="w-4 h-4" /> Xem tất cả tin tức <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
