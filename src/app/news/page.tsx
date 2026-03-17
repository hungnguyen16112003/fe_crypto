"use client";
import { useState } from "react";
import Image from "next/image";
import { Search, Clock, Eye, TrendingUp, Flame, Star } from "lucide-react";
import { Input } from "@/components/ui/input";
import { news } from "@/lib/mock-data";

const categoryLabels: Record<string, string> = {
  All: "Tất cả",
  Bitcoin: "Bitcoin",
  Ethereum: "Ethereum",
  DeFi: "DeFi",
  NFT: "NFT",
  "Pháp lý": "Pháp lý",
  "Sàn giao dịch": "Sàn giao dịch",
  Gaming: "Gaming",
  Regulation: "Pháp lý",
  Exchange: "Sàn giao dịch",
};

const categories = ["All", "Bitcoin", "Ethereum", "DeFi", "NFT", "Pháp lý", "Sàn giao dịch", "Gaming"];

export default function NewsPage() {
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

  const featured = news[0];

  return (
    <div className="grid-bg min-h-screen py-10 hero-gradient">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-[#3b82f6]/20 text-sm text-[#3b82f6] mb-4">
            <Flame className="w-4 h-4" />
            Tin tức crypto mới nhất
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] text-white mb-2">
            Tin Tức Crypto
          </h1>
          <p className="text-gray-400">Phân tích, góc nhìn và thông tin mới nhất từ thế giới tiền mã hóa</p>
        </div>

        {/* Featured Article */}
        <div className="glass rounded-3xl overflow-hidden border border-white/5 mb-10 group card-hover">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative h-72 md:h-auto overflow-hidden">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
            </div>
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="badge-blue px-3 py-1 rounded-full text-xs font-semibold">{featured.category}</span>
                {featured.hot && (
                  <span className="flex items-center gap-1 badge-red px-3 py-1 rounded-full text-xs font-semibold">
                    <Flame className="w-3 h-3" /> Nổi bật
                  </span>
                )}
              </div>
              <h2 className="text-2xl md:text-3xl font-bold font-['Space_Grotesk'] text-white mb-4 leading-tight group-hover:text-[#3b82f6] transition-colors">
                {featured.title}
              </h2>
              <p className="text-gray-400 leading-relaxed mb-6">{featured.summary}</p>
              <div className="flex items-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {featured.date}
                </div>
                <div className="flex items-center gap-1.5">
                  <Eye className="w-4 h-4" />
                  {featured.views} lượt xem
                </div>
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4" />
                  {featured.readTime}
                </div>
              </div>
              <div className="flex gap-2 mt-4 flex-wrap">
                {featured.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 rounded text-xs bg-white/5 text-gray-400 border border-white/10">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <Input
              placeholder="Tìm kiếm bài viết..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-[#3b82f6]/50"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-[#3b82f6] text-white"
                    : "glass border border-white/10 text-gray-400 hover:text-white"
                }`}
              >
                {categoryLabels[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <article key={item.id} className="glass rounded-2xl overflow-hidden card-hover border border-white/5 group flex flex-col">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="badge-blue px-2.5 py-1 rounded-full text-xs font-medium">{item.category}</span>
                  {item.hot && <span className="badge-red px-2.5 py-1 rounded-full text-xs font-medium">🔥</span>}
                </div>
                <button
                  onClick={() => toggleSave(item.id)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 flex items-center justify-center"
                >
                  <Star className={`w-4 h-4 ${saved.includes(item.id) ? "text-yellow-400 fill-yellow-400" : "text-white"}`} />
                </button>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-white font-semibold text-sm leading-snug mb-2 line-clamp-2 group-hover:text-[#3b82f6] transition-colors flex-1">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed line-clamp-2 mb-4">{item.summary}</p>
                <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-white/5 mt-auto">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{item.date}</span>
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{item.views}</span>
                  </div>
                  <span className="text-[#3b82f6]">{item.readTime}</span>
                </div>
                <div className="flex gap-1.5 mt-3 flex-wrap">
                  {item.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded text-[10px] bg-white/5 text-gray-500 border border-white/10">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Trending Topics */}
        <div className="mt-12">
          <h2 className="text-xl font-bold font-['Space_Grotesk'] text-white mb-6">Chủ Đề Nổi Bật</h2>
          <div className="flex flex-wrap gap-3">
            {["#Bitcoin", "#BTC ETF", "#DeFi", "#Ethereum", "#Solana", "#Airdrop", "#NFT", "#Web3", "#Blockchain", "#Altcoin"].map((topic) => (
              <button
                key={topic}
                className="px-4 py-2 rounded-full glass border border-white/10 text-sm text-gray-400 hover:text-[#3b82f6] hover:border-[#3b82f6]/30 transition-all"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
