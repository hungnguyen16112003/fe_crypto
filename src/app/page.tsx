"use client";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight, BookOpen, Users, Star, Clock, Zap,
  Play, ChevronRight, CheckCircle, TrendingUp,
  Award, Shield, Flame, Gift, Newspaper, BarChart2
} from "lucide-react";
import { courses, news, airdrops } from "@/lib/mock-data";
import ScrollReveal from "@/components/ScrollReveal";


const LEVEL: Record<string, { label: string; color: string }> = {
  Beginner: { label: "Cơ bản", color: "var(--primary)" },
  Intermediate: { label: "Trung cấp", color: "var(--blue-accent)" },
  Advanced: { label: "Nâng cao", color: "var(--secondary)" },
};

/* Color shorthands */
const PRIMARY = "var(--primary)";          // #00d4a1
const SECONDARY = "var(--secondary)";        // #ff6b35
const PRIMARY_G = "linear-gradient(135deg,#00d4a1 0%,#06b6d4 100%)";
const SECONDARY_G = "linear-gradient(135deg,#ff6b35 0%,#f7931e 60%,#ffd700 100%)";

export default function HomePage() {
  const topCourses = courses.slice(0, 6);
  const latestNews = news.slice(0, 3);
  const activeAirdrops = airdrops.filter(a => a.status === "Active").slice(0, 3);

  return (
    <div style={{ background: "var(--page-bg)", overflowX: "hidden" }}>

      {/* ══════════ HERO ══════════ */}
      <section className="relative overflow-hidden" style={{ height: "calc(100svh - 20px)", minHeight: 520 }}>

        {/* BG image */}
        <div className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1920&q=85')",
            backgroundSize: "cover", backgroundPosition: "center",
          }} />

        {/* Overlays */}
        <div className="absolute inset-0 z-0"
          style={{ background: "linear-gradient(135deg,rgba(0,0,0,.88) 0%,rgba(0,0,0,.65) 50%,rgba(0,0,0,.45) 100%)" }} />
        <div className="absolute bottom-0 left-0 w-96 h-96 z-0 pointer-events-none"
          style={{ background: "radial-gradient(circle,rgba(0,212,161,.18) 0%,transparent 70%)" }} />
        <div className="absolute top-0 right-0 w-80 h-80 z-0 pointer-events-none"
          style={{ background: "radial-gradient(circle,rgba(255,107,53,.15) 0%,transparent 70%)" }} />

        {/* Floating orbs – desktop only */}
        <div className="hidden md:block absolute top-32 right-[12%] w-28 h-28 rounded-full z-0 pointer-events-none animate-pulse"
          style={{ background: "rgba(0,212,161,.07)", border: "1px solid rgba(0,212,161,.15)", backdropFilter: "blur(4px)" }} />
        <div className="hidden md:block absolute bottom-40 right-[20%] w-16 h-16 rounded-full z-0 pointer-events-none"
          style={{ background: "rgba(255,107,53,.10)", border: "1px solid rgba(255,107,53,.2)" }} />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-start sm:justify-center h-full max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-16 sm:pt-28 sm:pb-28">

          {/* Badge */}
          <ScrollReveal variant="up" delay={1} className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 sm:mb-7 bg-white/10 border border-white/20 backdrop-blur-md text-xs sm:text-sm text-white/90">
            <Flame className="w-4 h-4 flex-shrink-0" style={{ color: SECONDARY }} />
            Nền tảng học Crypto #1 Việt Nam
          </ScrollReveal>

          {/* Heading */}
          <ScrollReveal variant="up" delay={2} as="h1" className="font-black leading-[1.08] tracking-tight mb-5 sm:mb-6"
            style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(2.6rem,8vw,5.5rem)" }}>
            <span style={{ background: SECONDARY_G, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", display: "block" }}>
              Bí Quyết Làm Giàu
            </span>
            <span style={{ color: "#fff", display: "block", textShadow: "0 2px 20px rgba(0,0,0,.5)" }}>Crypto</span>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={3}>
            <p className="flex items-start gap-2.5 text-white/75 leading-relaxed mb-2 sm:mb-3 max-w-xl"
              style={{ fontSize: "clamp(.95rem,2.5vw,1.125rem)" }}>
              <TrendingUp className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: SECONDARY }} />
              Chiến lược giao dịch, phân tích kỹ thuận &amp; tín hiệu thị trường từ các chuyên gia hàng đầu – cập nhật 24/7.
            </p>
            <p className="flex items-start gap-2.5 text-white/65 mb-8 sm:mb-10 max-w-lg" style={{ fontSize: "clamp(.875rem,2vw,1rem)" }}>
              <BarChart2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: PRIMARY }} />
              <span>
                Đồng hành cùng trader Việt{" "}
                <span className="font-semibold" style={{ color: SECONDARY }}>tối đa hóa lợi nhuận</span>
                {" "}và{" "}
                <span className="font-semibold" style={{ color: PRIMARY }}>x10 hiệu quả đầu tư!</span>
              </span>
            </p>
          </ScrollReveal>

          {/* CTAs */}
          <ScrollReveal variant="up" delay={4}>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-10">
            {/* Primary CTA – nổi bật tối đa */}
            <Link href="/courses"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-black transition-all hover:scale-105 hover:-translate-y-0.5 active:scale-95 text-sm sm:text-base"
              style={{
                background: "linear-gradient(135deg,#ff6b35 0%,#f7931e 60%,#ffd700 100%)",
                color: "#fff",
                boxShadow: "0 0 0 2px rgba(255,255,255,0.35), 0 12px 36px rgba(255,107,53,.55), 0 4px 12px rgba(0,0,0,.3)",
                textShadow: "0 1px 3px rgba(0,0,0,.25)",
              }}>
              <BookOpen className="w-5 h-5 drop-shadow" />
              Tham gia khóa học
              <ArrowRight className="w-4 h-4" />
            </Link>

            {/* Secondary CTA */}
            <Link href="/news"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-semibold text-sm sm:text-base backdrop-blur-md transition-all hover:bg-white/20 active:scale-95"
              style={{
                background: "rgba(255,255,255,0.12)",
                border: "2px solid rgba(255,255,255,0.55)",
                color: "#fff",
                boxShadow: "0 4px 16px rgba(0,0,0,.2)",
              }}>
              <Newspaper className="w-5 h-5" />
              Đọc tin tức
            </Link>
            </div>
          </ScrollReveal>

        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/35 flex justify-center pt-2">
            <div className="w-1 h-3 rounded-full bg-white/50" />
          </div>
        </div>
      </section>

      {/* ══════════ COURSES ══════════ */}
      <section className="py-16 sm:py-20" style={{ background: "var(--page-bg)" }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">

          {/* Header */}
          <ScrollReveal variant="up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-3"
                style={{ background: "rgba(255,107,53,.12)", color: SECONDARY, border: "1px solid rgba(255,107,53,.28)" }}>
                <BookOpen className="w-3.5 h-3.5" /> Khóa học nổi bật
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black"
                style={{ color: "var(--text-main)" }}>
                Nâng Cấp Kỹ Năng Crypto
              </h2>
              <p className="mt-1.5 text-sm sm:text-base" style={{ color: "var(--text-sub)" }}>
                Từ cơ bản đến nâng cao – học với chuyên gia thực chiến
              </p>
            </div>
            <Link href="/courses"
              className="self-start sm:self-auto inline-flex items-center gap-1.5 text-sm font-bold transition-all hover:gap-2.5"
              style={{ color: SECONDARY }}>
              Tất cả khóa học <ChevronRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          {/* Grid – each card fades up with stagger */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {topCourses.map((course, i) => {
              const lv = LEVEL[course.level] ?? { label: course.level, color: "var(--text-muted)" };
              const delays = [0,1,2,3,4,5] as const;
              return (
                <ScrollReveal key={course.id} variant="up" delay={delays[i % 6]}>
                  <Link href="/courses"
                    className="group flex flex-col rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 h-full"
                    style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", boxShadow: "var(--card-shadow)" }}>

                  {/* Thumbnail */}
                  <div className="relative overflow-hidden flex-shrink-0" style={{ height: 196 }}>
                    <Image src={course.image} alt={course.title} fill
                      sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold text-white"
                      style={{ background: lv.color }}>
                      {lv.label}
                    </span>
                    {course.free && (
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-black text-black"
                        style={{ background: PRIMARY_G }}>
                        FREE
                      </span>
                    )}
                    {course.trending && (
                      <span className="absolute bottom-3 left-3 flex items-center gap-1 text-[11px] font-semibold"
                        style={{ color: SECONDARY }}>
                        <Flame className="w-3 h-3" /> Trending
                      </span>
                    )}
                    {/* Play button on hover */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-xl">
                        <Play className="w-5 h-5 text-white ml-0.5" />
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-4 sm:p-5 flex flex-col flex-1">
                    <h3 className="font-bold text-sm leading-snug mb-3 line-clamp-2 group-hover:transition-colors"
                      style={{ color: "var(--text-main)" }}>
                      {course.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs mb-3" style={{ color: "var(--text-sub)" }}>
                      <span className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                        <b className="text-yellow-500">{course.rating}</b>
                        <span className="text-[11px]">({course.reviews.toLocaleString()})</span>
                      </span>
                      <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {course.students}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {course.duration}</span>
                    </div>

                    <ul className="space-y-1.5 mb-4">
                      {course.topics.slice(0, 3).map(t => (
                        <li key={t} className="flex items-start gap-2 text-xs" style={{ color: "var(--text-sub)" }}>
                          <CheckCircle className="w-3.5 h-3.5 flex-shrink-0 mt-px" style={{ color: PRIMARY }} />
                          <span className="line-clamp-1">{t}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex items-center justify-between mt-auto pt-3"
                      style={{ borderTop: "1px solid var(--card-border)" }}>
                      <div>
                        <span className="font-black text-base"
                          style={{ color: course.free ? PRIMARY : SECONDARY }}>
                          {course.free ? "Miễn phí" : course.price}
                        </span>
                        {!course.free && (
                          <span className="text-xs line-through ml-1.5" style={{ color: "var(--text-muted)" }}>
                            {course.originalPrice}
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-bold flex items-center gap-1" style={{ color: SECONDARY }}>
                        Xem ngay <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>

          {/* CTA Banner */}
          <ScrollReveal variant="scale" className="mt-10 rounded-3xl overflow-hidden relative"
            style={{ background: "linear-gradient(135deg,#0a0e1a 0%,#111827 100%)" }}>
            <div className="absolute inset-0 opacity-15"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=50')", backgroundSize: "cover", backgroundPosition: "center" }} />
            <div className="absolute top-0 right-0 w-72 h-72 pointer-events-none"
              style={{ background: "radial-gradient(circle,rgba(255,107,53,.14) 0%,transparent 70%)" }} />
            <div className="absolute bottom-0 left-0 w-64 h-64 pointer-events-none"
              style={{ background: "radial-gradient(circle,rgba(0,212,161,.10) 0%,transparent 70%)" }} />

            <div className="relative z-10 p-8 sm:p-12 md:p-14 flex flex-col md:flex-row items-center justify-between gap-7">
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                  <Award className="w-5 h-5" style={{ color: SECONDARY }} />
                  <span className="font-semibold text-sm" style={{ color: SECONDARY }}>Chứng chỉ hoàn thành</span>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-2">
                  Bắt Đầu Hành Trình Ngay Hôm Nay
                </h3>
                <p className="text-white/55 text-sm sm:text-base">
                  Tham gia cùng 125.000+ học viên đang đầu tư thành công với Crypto.
                </p>
              </div>
              <Link href="/courses"
                className="flex-shrink-0 inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl font-bold text-sm text-white transition-all hover:scale-105 active:scale-95 whitespace-nowrap"
                style={{ background: SECONDARY_G, boxShadow: "0 10px 30px rgba(255,107,53,.40)" }}>
                <Zap className="w-5 h-5" /> Đăng ký miễn phí
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ══════════ WHY US ══════════ */}
      <section className="py-14 sm:py-20" style={{ background: "var(--info-bg)" }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Header */}
          <ScrollReveal variant="up" className="text-center mb-8 sm:mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-3"
              style={{ background: "rgba(0,212,161,.12)", color: PRIMARY, border: "1px solid rgba(0,212,161,.28)" }}>
              <Shield className="w-3.5 h-3.5" /> Vì sao chọn chúng tôi
            </span>
            <h2 className="text-2xl sm:text-3xl font-black mb-2" style={{ color: "var(--text-main)" }}>
              Tại Sao Chọn CryptoVN?
            </h2>
            <p className="text-sm sm:text-base" style={{ color: "var(--text-sub)" }}>
              Nền tảng học tập &amp; đầu tư crypto uy tín nhất Việt Nam
            </p>
          </ScrollReveal>

          {/* Cards – Mobile: horizontal list, Desktop: 4-col grid */}
          <div className="flex flex-col sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {([
              { icon: BookOpen, clr: "#ff6b35", bg: "rgba(255,107,53,.10)", bd: "rgba(255,107,53,.25)", title: "Khóa Học Chất Lượng", desc: "6+ khóa học cập nhật liên tục theo thị trường thực tế" },
              { icon: BarChart2, clr: "#3b82f6", bg: "rgba(59,130,246,.10)", bd: "rgba(59,130,246,.25)", title: "Tín Hiệu Giao Dịch", desc: "Nhận tín hiệu mua/bán chính xác từ chuyên gia 24/7" },
              { icon: Shield,    clr: "#00d4a1", bg: "rgba(0,212,161,.10)",  bd: "rgba(0,212,161,.25)",  title: "Cộng Đồng An Toàn",  desc: "125K+ thành viên – môi trường học tập lành mạnh" },
              { icon: Award,     clr: "#f7931e", bg: "rgba(247,147,30,.10)", bd: "rgba(247,147,30,.25)", title: "Chứng Chỉ Quốc Tế",  desc: "Được công nhận toàn cầu sau khi hoàn thành khóa học" },
            ] as const).map((item, i) => {
              const delays = [1, 2, 3, 4] as const;
              return (
                <ScrollReveal key={item.title} variant="up" delay={delays[i]}>
                  <div
                    className="rounded-2xl transition-all duration-300 hover:-translate-y-1 flex sm:flex-col items-center sm:items-start gap-4 p-4 sm:p-6"
                    style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", boxShadow: "var(--card-shadow)", borderLeft: `3.5px solid ${item.clr}` }}>
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0 sm:mb-3"
                      style={{ background: item.bg, border: `1px solid ${item.bd}` }}>
                      <item.icon className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: item.clr }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-sm mb-1" style={{ color: "var(--text-main)" }}>{item.title}</h4>
                      <p className="text-xs leading-relaxed" style={{ color: "var(--text-sub)" }}>{item.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════ NEWS + AIRDROPS ══════════ */}
      <section className="py-16 sm:py-20" style={{ background: "var(--page-bg)" }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">

            {/* News */}
            <ScrollReveal variant="left" className="lg:col-span-3">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-2"
                    style={{ background: "rgba(59,130,246,.12)", color: "var(--blue-accent)", border: "1px solid rgba(59,130,246,.28)" }}>
                    <Newspaper className="w-3.5 h-3.5" /> Tin tức
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black" style={{ color: "var(--text-main)" }}>Tin Tức Mới Nhất</h2>
                </div>
                <Link href="/news" className="text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all"
                  style={{ color: "var(--blue-accent)" }}>
                  Xem tất cả <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {latestNews.map(item => (
                  <Link key={item.id} href="/news"
                    className="flex gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-2xl group transition-all duration-200 hover:-translate-y-0.5"
                    style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", boxShadow: "var(--card-shadow)" }}>
                    <div className="relative rounded-xl overflow-hidden flex-shrink-0" style={{ width: 88, height: 72 }}>
                      <Image src={item.image} alt={item.title} fill sizes="88px"
                        className="object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold"
                          style={{ background: "rgba(59,130,246,.1)", color: "var(--blue-accent)", border: "1px solid rgba(59,130,246,.2)" }}>
                          {item.category}
                        </span>
                        {item.hot && <Flame className="w-3.5 h-3.5 flex-shrink-0" style={{ color: SECONDARY }} />}
                      </div>
                      <h4 className="text-xs sm:text-sm font-semibold leading-snug line-clamp-2 group-hover:transition-colors"
                        style={{ color: "var(--text-main)" }}>
                        {item.title}
                      </h4>
                      <p className="text-[11px] mt-1" style={{ color: "var(--text-muted)" }}>
                        {item.date} · {item.readTime}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </ScrollReveal>

            {/* Airdrops */}
            <ScrollReveal variant="right" delay={1} className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-2"
                    style={{ background: "rgba(0,212,161,.12)", color: PRIMARY, border: "1px solid rgba(0,212,161,.28)" }}>
                    <Gift className="w-3.5 h-3.5" /> Airdrop
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black" style={{ color: "var(--text-main)" }}>Đang Diễn Ra</h2>
                </div>
                <Link href="/airdrops" className="text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all"
                  style={{ color: PRIMARY }}>
                  Xem tất cả <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {activeAirdrops.map(drop => (
                  <div key={drop.id} className="p-4 rounded-2xl"
                    style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", boxShadow: "var(--card-shadow)" }}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                        style={{ background: "rgba(0,212,161,.12)", border: "1px solid rgba(0,212,161,.25)" }}>
                        {drop.logo}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm truncate" style={{ color: "var(--text-main)" }}>{drop.name}</p>
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded"
                          style={{ background: "rgba(0,212,161,.12)", color: "#059669", border: "1px solid rgba(0,212,161,.3)" }}>
                          Đang hoạt động
                        </span>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>Ước tính</p>
                        <p className="text-xs sm:text-sm font-black" style={{ color: PRIMARY }}>{drop.estimatedValue}</p>
                      </div>
                    </div>
                    <Link href="/airdrops"
                      className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl text-xs font-bold text-white transition-all hover:opacity-90 active:scale-95"
                      style={{ background: PRIMARY_G }}>
                      <Gift className="w-3.5 h-3.5" /> Tham gia ngay
                    </Link>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

    </div>
  );
}
