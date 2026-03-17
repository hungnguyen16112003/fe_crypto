"use client";
import { useState } from "react";
import Image from "next/image";
import {
  BookOpen, Star, Users, Clock, Play, Search,
  CheckCircle, Award, Zap, ArrowRight
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { courses } from "@/lib/mock-data";
import toast from "react-hot-toast";

const categories = [
  { value: "All", label: "Tất cả" },
  { value: "Bitcoin", label: "Bitcoin" },
  { value: "DeFi", label: "DeFi" },
  { value: "Development", label: "Lập trình" },
  { value: "Trading", label: "Giao dịch" },
  { value: "NFT", label: "NFT" },
];

const levels = [
  { value: "All Levels", label: "Mọi cấp độ" },
  { value: "Beginner", label: "Người mới" },
  { value: "Intermediate", label: "Trung cấp" },
  { value: "Advanced", label: "Nâng cao" },
];

const levelColors: Record<string, string> = {
  Beginner: "badge-green",
  Intermediate: "badge-blue",
  Advanced: "badge-purple",
};

const levelLabels: Record<string, string> = {
  Beginner: "Người mới",
  Intermediate: "Trung cấp",
  Advanced: "Nâng cao",
};

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All Levels");
  const [freeOnly, setFreeOnly] = useState(false);
  const [enrolled, setEnrolled] = useState<number[]>([]);

  const handleEnroll = (id: number, title: string) => {
    if (enrolled.includes(id)) return;
    setEnrolled((prev) => [...prev, id]);
    toast.success(`Đăng ký thành công khóa học! 🎓`);
  };

  const filtered = courses.filter((c) => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.instructor.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || c.category === category;
    const matchLevel = level === "All Levels" || c.level === level;
    const matchFree = !freeOnly || c.free;
    return matchSearch && matchCat && matchLevel && matchFree;
  });

  return (
    <div className="grid-bg min-h-screen py-10 hero-gradient">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-[#f59e0b]/20 text-sm text-[#f59e0b] mb-4">
            <BookOpen className="w-4 h-4" />
            {courses.length} khóa học có sẵn
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] text-white mb-3">
            Học Crypto Từ Cơ Bản
          </h1>
          <p className="text-gray-400 max-w-2xl text-base leading-relaxed">
            Từ người mới bắt đầu đến chuyên gia – các khóa học tiếng Việt giúp bạn hiểu crypto một cách dễ dàng và thực tế.
          </p>

          {/* Quick stats */}
          <div className="flex flex-wrap gap-6 mt-5">
            {[
              { icon: Users, label: "500K+ Học viên", color: "#00d4a1" },
              { icon: BookOpen, label: `${courses.length} Khóa học`, color: "#3b82f6" },
              { icon: Award, label: "Có chứng chỉ", color: "#f59e0b" },
              { icon: Zap, label: "Miễn phí một số khóa", color: "#8b5cf6" },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} className="flex items-center gap-2 text-sm text-gray-400">
                <Icon className="w-4 h-4" style={{ color }} />
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* Beginner Banner */}
        <div className="glass rounded-2xl p-5 border border-[#00d4a1]/20 mb-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="text-3xl">👋</div>
          <div className="flex-1">
            <p className="text-white font-semibold mb-1">Bạn mới tìm hiểu về crypto?</p>
            <p className="text-gray-400 text-sm">Bắt đầu với khóa <span className="text-[#00d4a1] font-medium">"Bitcoin Cơ Bản"</span> – miễn phí, dễ hiểu, phù hợp cho người chưa biết gì.</p>
          </div>
          <button
            onClick={() => handleEnroll(courses[0]?.id ?? 1, courses[0]?.title ?? "")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#00d4a1] to-cyan-400 text-black font-bold text-sm whitespace-nowrap hover:opacity-90 transition-all"
          >
            <Play className="w-4 h-4" /> Bắt đầu ngay
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-3 mb-8 flex-wrap">
          <div className="relative flex-1 min-w-56">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <Input
              placeholder="Tìm khóa học hoặc giảng viên..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-gray-500"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((c) => (
              <button
                key={c.value}
                onClick={() => setCategory(c.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  category === c.value ? "bg-[#f59e0b] text-black" : "glass border border-white/10 text-gray-400 hover:text-white"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 text-sm focus:outline-none focus:border-[#f59e0b]/50"
          >
            {levels.map((l) => (
              <option key={l.value} value={l.value} className="bg-gray-900">{l.label}</option>
            ))}
          </select>
          <button
            onClick={() => setFreeOnly((p) => !p)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
              freeOnly ? "bg-[#00d4a1] text-black" : "glass border border-white/10 text-gray-400"
            }`}
          >
            <Zap className="w-4 h-4" />
            Chỉ miễn phí
          </button>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((course) => (
            <div key={course.id} className="glass rounded-2xl overflow-hidden card-hover border border-white/5 group flex flex-col">
              {/* Thumbnail */}
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${levelColors[course.level]}`}>
                    {levelLabels[course.level] || course.level}
                  </span>
                  {course.free && (
                    <span className="badge-green px-2.5 py-1 rounded-full text-[10px] font-bold">MIỄN PHÍ</span>
                  )}
                </div>
                {/* Play overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Play className="w-5 h-5 text-white ml-0.5" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-white font-semibold text-sm leading-snug mb-1 line-clamp-2 group-hover:text-[#f59e0b] transition-colors">
                  {course.title}
                </h3>
                <p className="text-gray-500 text-xs mb-3">Giảng viên: {course.instructor}</p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${i < Math.floor(course.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-600"}`}
                      />
                    ))}
                  </div>
                  <span className="text-yellow-400 text-xs font-bold">{course.rating}</span>
                  <span className="text-gray-500 text-xs">({course.reviews.toLocaleString()} đánh giá)</span>
                </div>

                {/* Meta */}
                <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{course.duration}</span>
                  <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{course.lessons} bài</span>
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" />{course.students}</span>
                </div>

                {/* Topics preview */}
                <div className="mb-4 space-y-1.5">
                  {course.topics.slice(0, 2).map((topic) => (
                    <div key={topic} className="flex items-center gap-2 text-xs text-gray-400">
                      <CheckCircle className="w-3 h-3 text-[#00d4a1] flex-shrink-0" />
                      {topic}
                    </div>
                  ))}
                </div>

                {/* Enroll button - no price shown */}
                <div className="mt-auto pt-3 border-t border-white/5">
                  <button
                    onClick={() => handleEnroll(course.id, course.title)}
                    className={`w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-bold transition-all ${
                      enrolled.includes(course.id)
                        ? "bg-[#00d4a1]/20 text-[#00d4a1] border border-[#00d4a1]/30"
                        : course.free
                        ? "bg-gradient-to-r from-[#00d4a1] to-cyan-400 text-black hover:opacity-90 hover:scale-[1.02]"
                        : "bg-gradient-to-r from-[#f59e0b] to-yellow-400 text-black hover:opacity-90 hover:scale-[1.02]"
                    }`}
                  >
                    {enrolled.includes(course.id) ? (
                      <><CheckCircle className="w-4 h-4" /> Đã đăng ký</>
                    ) : course.free ? (
                      <><Play className="w-4 h-4" /> Học miễn phí</>
                    ) : (
                      <><ArrowRight className="w-4 h-4" /> Xem khóa học</>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Learning Paths */}
        <div className="mt-16">
          <div className="mb-8">
            <h2 className="text-2xl font-bold font-['Space_Grotesk'] text-white mb-2 flex items-center gap-2">
              <Award className="w-6 h-6 text-[#f59e0b]" />
              Lộ Trình Học Đề Xuất
            </h2>
            <p className="text-gray-400 text-sm">Theo các lộ trình có sẵn để học hiệu quả hơn</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                emoji: "🚀",
                title: "Người mới → Chuyên gia",
                desc: "Dành cho ai chưa biết gì về crypto",
                numCourses: 4,
                duration: "40 giờ",
                color: "#00d4a1",
                steps: ["Crypto là gì?", "Bitcoin cơ bản", "Phân tích kỹ thuật", "Giao dịch nâng cao"],
              },
              {
                emoji: "⚡",
                title: "Lập trình Blockchain",
                desc: "Dành cho developer muốn vào web3",
                numCourses: 3,
                duration: "55 giờ",
                color: "#3b82f6",
                steps: ["Solidity căn bản", "Smart Contract", "Xây dựng dApp"],
              },
              {
                emoji: "💎",
                title: "Chuyên gia DeFi",
                desc: "Tối ưu lợi nhuận từ DeFi protocols",
                numCourses: 3,
                duration: "38 giờ",
                color: "#8b5cf6",
                steps: ["DeFi Protocols", "Chiến lược Yield", "Quản lý rủi ro"],
              },
            ].map((path) => (
              <div key={path.title} className="glass rounded-2xl p-6 border border-white/5 card-hover flex flex-col">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                  style={{ background: `${path.color}15`, border: `1px solid ${path.color}30` }}
                >
                  {path.emoji}
                </div>
                <h3 className="text-white font-bold mb-1 font-['Space_Grotesk']">{path.title}</h3>
                <p className="text-gray-500 text-xs mb-1">{path.desc}</p>
                <p className="text-gray-500 text-xs mb-4">{path.numCourses} khóa học · {path.duration}</p>
                <div className="space-y-2 flex-1">
                  {path.steps.map((step, i) => (
                    <div key={step} className="flex items-center gap-3 text-sm">
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                        style={{ background: `${path.color}15`, color: path.color }}
                      >
                        {i + 1}
                      </div>
                      <span className="text-gray-400">{step}</span>
                    </div>
                  ))}
                </div>
                <button
                  className="mt-5 w-full py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                  style={{ background: `${path.color}15`, color: path.color, border: `1px solid ${path.color}30` }}
                >
                  Bắt đầu lộ trình →
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ for beginners */}
        <div className="mt-12 glass rounded-2xl p-8 border border-white/5">
          <h2 className="text-xl font-bold font-['Space_Grotesk'] text-white mb-6">❓ Câu Hỏi Thường Gặp</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { q: "Tôi chưa biết gì về crypto, bắt đầu từ đâu?", a: "Hãy bắt đầu với khóa 'Bitcoin Cơ Bản' – miễn phí, không cần kiến thức nền tảng." },
              { q: "Có cần bỏ tiền ra để học không?", a: "Nhiều khóa học hoàn toàn miễn phí. Chỉ một số khóa nâng cao mới tính phí." },
              { q: "Học xong có thể làm gì?", a: "Bạn sẽ hiểu cách đầu tư an toàn, tham gia DeFi, và nắm bắt cơ hội airdrop." },
              { q: "Bao lâu để hoàn thành một khóa?", a: "Mỗi khóa từ 5 đến 20 giờ học, bạn có thể học theo tốc độ của mình." },
            ].map(({ q, a }) => (
              <div key={q} className="space-y-1">
                <p className="text-white text-sm font-semibold">{q}</p>
                <p className="text-gray-400 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
