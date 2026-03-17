"use client";
import { useState } from "react";
import Image from "next/image";
import {
  Calendar, MapPin, Users, Globe, Video, Search, ExternalLink,
  Mic, Tag
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { events } from "@/lib/mock-data";
import toast from "react-hot-toast";

const eventTypes = [
  { value: "All", label: "Tất cả" },
  { value: "Conference", label: "Hội nghị" },
  { value: "Hackathon", label: "Hackathon" },
  { value: "Virtual", label: "Trực tuyến" },
  { value: "Workshop", label: "Workshop" },
];

const typeColors: Record<string, string> = {
  Conference: "badge-blue",
  Hackathon: "badge-purple",
  Virtual: "badge-green",
  Workshop: "badge-gold",
};

const typeLabels: Record<string, string> = {
  Conference: "Hội nghị",
  Hackathon: "Hackathon",
  Virtual: "Trực tuyến",
  Workshop: "Workshop",
};

export default function EventsPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [registered, setRegistered] = useState<number[]>([]);

  const handleRegister = (id: number, title: string) => {
    if (registered.includes(id)) return;
    setRegistered((prev) => [...prev, id]);
    toast.success(`Đăng ký thành công! Kiểm tra email nhé 📅`);
  };

  const filtered = events.filter((e) => {
    const matchSearch = e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.location.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "All" || e.type === typeFilter;
    return matchSearch && matchType;
  });

  return (
    <div className="grid-bg min-h-screen py-10 hero-gradient">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-[#f97316]/20 text-sm text-[#f97316] mb-4">
            <Calendar className="w-4 h-4" />
            {events.length} sự kiện sắp diễn ra
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] text-white mb-3">
            Sự Kiện Crypto
          </h1>
          <p className="text-gray-400 max-w-2xl text-base leading-relaxed">
            Hội nghị, hackathon, và các sự kiện trực tuyến trong hệ sinh thái blockchain – không bỏ lỡ cơ hội nào.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row gap-3 mb-8 flex-wrap">
          <div className="relative flex-1 min-w-56">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <Input
              placeholder="Tìm sự kiện hoặc địa điểm..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-gray-500"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {eventTypes.map((t) => (
              <button
                key={t.value}
                onClick={() => setTypeFilter(t.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  typeFilter === t.value
                    ? "bg-[#f97316] text-white"
                    : "glass border border-white/10 text-gray-400 hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((event) => (
            <div
              key={event.id}
              className="glass rounded-2xl overflow-hidden card-hover border border-white/5 group flex flex-col"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden flex-shrink-0">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${typeColors[event.type] || "badge-blue"}`}>
                    {typeLabels[event.type] || event.type}
                  </span>
                  {event.virtual && (
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold badge-green">Trực tuyến</span>
                  )}
                </div>
                {event.price === "Free" && (
                  <div className="absolute bottom-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold badge-green">MIỄN PHÍ</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col gap-3 flex-1">
                <h3 className="text-white font-semibold leading-snug line-clamp-2 group-hover:text-[#f97316] transition-colors font-['Space_Grotesk']">
                  {event.title}
                </h3>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Calendar className="w-4 h-4 text-[#f97316] flex-shrink-0" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <MapPin className="w-4 h-4 text-[#3b82f6] flex-shrink-0" />
                    {event.location}
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Users className="w-4 h-4 text-[#00d4a1] flex-shrink-0" />
                    {event.attendees} người tham dự
                  </div>
                  {event.speaker && (
                    <div className="flex items-center gap-2 text-gray-400">
                      <Mic className="w-4 h-4 text-[#8b5cf6] flex-shrink-0" />
                      <span className="line-clamp-1">{event.speaker}</span>
                    </div>
                  )}
                </div>

                <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">{event.description}</p>

                {/* Tags */}
                <div className="flex gap-1.5 flex-wrap">
                  {event.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded text-[10px] bg-white/5 text-gray-400 border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-white/5 mt-auto">
                  <div>
                    <p className="text-[10px] text-gray-500 mb-0.5">Phí tham dự</p>
                    <span className={`text-sm font-bold ${event.price === "Free" ? "text-[#00d4a1]" : "text-white"}`}>
                      {event.price === "Free" ? "Miễn phí" : event.price}
                    </span>
                  </div>
                  <button
                    onClick={() => handleRegister(event.id, event.title)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                      registered.includes(event.id)
                        ? "bg-[#00d4a1]/20 text-[#00d4a1] border border-[#00d4a1]/30"
                        : "bg-[#f97316] text-white hover:opacity-90 hover:scale-105"
                    }`}
                  >
                    {registered.includes(event.id) ? "✓ Đã đăng ký" : "Đăng ký"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Submit Event CTA */}
        <div className="mt-14">
          <div className="glass rounded-2xl p-8 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-white font-semibold text-lg mb-1">Bạn có sự kiện muốn đăng?</p>
              <p className="text-gray-400 text-sm">Đăng sự kiện của bạn miễn phí – tiếp cận hàng ngàn người trong cộng đồng crypto Việt Nam.</p>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#f97316] to-orange-400 text-white font-semibold hover:opacity-90 whitespace-nowrap">
              <ExternalLink className="w-4 h-4" />
              Gửi sự kiện
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
