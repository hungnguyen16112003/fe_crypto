"use client";
import { useState } from "react";
import { Gift, CheckCircle2, Clock, Users, Zap, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { airdrops } from "@/lib/mock-data";
import toast from "react-hot-toast";

const statusFilters = [
  { value: "All", label: "Tất cả" },
  { value: "Active", label: "Đang hoạt động" },
  { value: "Upcoming", label: "Sắp ra mắt" },
  { value: "Ended", label: "Đã kết thúc" },
];

const categoryFilters = ["All", "Layer 2", "DeFi", "DEX", "Infrastructure", "Restaking"];

const difficultyColors: Record<string, string> = {
  Easy: "badge-green",
  Medium: "badge-blue",
  Hard: "badge-orange",
};

const difficultyLabels: Record<string, string> = {
  Easy: "Dễ",
  Medium: "Trung bình",
  Hard: "Khó",
};

function CountdownTimer({ endDate }: { endDate: string }) {
  const diff = new Date(endDate).getTime() - Date.now();
  const days = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
  const hours = Math.max(0, Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
  return (
    <div className="flex items-center gap-2">
      {[{ label: "Ngày", val: days }, { label: "Giờ", val: hours }].map(({ label, val }) => (
        <div key={label} className="countdown-item">
          <p className="text-[#00d4a1] font-bold text-lg leading-tight">{val.toString().padStart(2, "0")}</p>
          <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>{label}</p>
        </div>
      ))}
    </div>
  );
}

export default function AirdropsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [claimed, setClaimed] = useState<number[]>([]);

  const handleClaim = (id: number, name: string) => {
    if (claimed.includes(id)) return;
    setClaimed((prev) => [...prev, id]);
    toast.success(`Đang theo dõi airdrop ${name}! 🎉`);
  };

  const filtered = airdrops.filter((a) => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || a.status === statusFilter;
    const matchCat = categoryFilter === "All" || a.category === categoryFilter;
    return matchSearch && matchStatus && matchCat;
  });

  return (
    <div className="grid-bg min-h-screen py-10 hero-gradient">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm mb-4"
            style={{ background: "rgba(0,212,161,.10)", border: "1px solid rgba(0,212,161,0.25)", color: "#00d4a1" }}>
            <Gift className="w-4 h-4" />
            {airdrops.filter((a) => a.status === "Active").length} Airdrop đang hoạt động
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] mb-3"
            style={{ color: "var(--text-main)" }}>
            Theo Dõi Airdrop
            <span className="ml-3 text-lg font-normal" style={{ color: "var(--text-sub)" }}>
              – Nhận token miễn phí
            </span>
          </h1>
          <p style={{ color: "var(--text-sub)" }} className="max-w-2xl">
            Theo dõi các airdrop tiềm năng với giá trị ước tính, hướng dẫn nhiệm vụ và thời hạn tham gia.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Đang hoạt động", value: airdrops.filter((a) => a.status === "Active").length, color: "#00d4a1" },
            { label: "Sắp ra mắt", value: airdrops.filter((a) => a.status === "Upcoming").length, color: "#3b82f6" },
            { label: "Đã kết thúc", value: airdrops.filter((a) => a.status === "Ended").length, color: "#6b7280" },
            { label: "Giá trị ước tính", value: "~$25K+", color: "#ff6b35" },
          ].map((s) => (
            <div key={s.label} className="glass rounded-xl p-4 text-center">
              <p className="text-3xl font-bold font-['Space_Grotesk']" style={{ color: s.color }}>{s.value}</p>
              <p className="text-sm mt-1" style={{ color: "var(--text-sub)" }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
            <Input
              placeholder="Tìm kiếm airdrop..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
              style={{
                background: "var(--card-bg)",
                borderColor: "var(--card-border)",
                color: "var(--text-main)",
              }}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {statusFilters.map((f) => (
              <button
                key={f.value}
                onClick={() => setStatusFilter(f.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  statusFilter === f.value ? "text-white" : "glass"
                }`}
                style={statusFilter === f.value
                  ? { background: "linear-gradient(135deg,#00d4a1 0%,#06b6d4 100%)", color: "#000" }
                  : { color: "var(--text-sub)", borderColor: "var(--card-border)" }
                }
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2 flex-wrap">
            {categoryFilters.map((f) => (
              <button
                key={f}
                onClick={() => setCategoryFilter(f)}
                className="px-3 py-2 rounded-lg text-xs font-medium transition-all glass"
                style={
                  categoryFilter === f
                    ? { background: "rgba(0,212,161,0.12)", color: "#00d4a1", border: "1px solid rgba(0,212,161,0.3)" }
                    : { color: "var(--text-sub)", borderColor: "var(--card-border)" }
                }
              >
                {f === "All" ? "Tất cả" : f}
              </button>
            ))}
          </div>
        </div>

        {/* Airdrop Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((drop) => (
            <div
              key={drop.id}
              className="glass rounded-2xl p-6 card-hover flex flex-col gap-4"
              style={{
                borderColor: drop.status === "Active"
                  ? "rgba(0,212,161,0.25)"
                  : drop.status === "Upcoming"
                  ? "rgba(59,130,246,0.25)"
                  : "var(--card-border)",
              }}
            >
              {/* Top */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background: `${drop.color}15`, border: `1px solid ${drop.color}30` }}
                  >
                    {drop.logo}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-bold font-['Space_Grotesk']" style={{ color: "var(--text-main)" }}>
                        {drop.name}
                      </p>
                      <span className="text-xs" style={{ color: "var(--text-muted)" }}>{drop.symbol}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                      drop.status === "Active" ? "badge-green" :
                      drop.status === "Upcoming" ? "badge-blue" : ""
                    }`}
                    style={drop.status === "Ended"
                      ? { color: "var(--text-muted)", background: "rgba(107,114,128,0.12)", border: "1px solid rgba(107,114,128,0.2)" }
                      : {}}
                    >
                      {drop.status === "Active" ? "Đang hoạt động" :
                       drop.status === "Upcoming" ? "Sắp ra mắt" : "Đã kết thúc"}
                    </span>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-[10px] font-medium ${difficultyColors[drop.difficulty]}`}>
                  {difficultyLabels[drop.difficulty] || drop.difficulty}
                </span>
              </div>

              {/* Info boxes */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg p-2.5" style={{ background: "var(--info-bg)" }}>
                  <p className="text-[10px] mb-0.5 font-medium" style={{ color: "var(--text-sub)" }}>Giá trị ước tính</p>
                  <p className="font-semibold text-sm" style={{ color: "#00b089" }}>{drop.estimatedValue}</p>
                </div>
                <div className="rounded-lg p-2.5" style={{ background: "var(--info-bg)" }}>
                  <p className="text-[10px] mb-0.5 font-medium" style={{ color: "var(--text-sub)" }}>Người tham gia</p>
                  <p className="font-semibold text-sm flex items-center gap-1" style={{ color: "var(--text-main)" }}>
                    <Users className="w-3 h-3" style={{ color: "var(--text-muted)" }} />
                    {drop.participants}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs leading-relaxed" style={{ color: "var(--text-sub)" }}>
                {drop.description}
              </p>

              {/* Tasks */}
              <div>
                <p className="text-xs mb-2 font-semibold" style={{ color: "var(--text-main)" }}>
                  Nhiệm vụ cần thực hiện
                </p>
                <div className="space-y-1.5">
                  {drop.tasks.map((task, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs">
                      <CheckCircle2
                        className="w-3.5 h-3.5 flex-shrink-0"
                        style={{ color: drop.status === "Ended" ? "#00d4a1" : "var(--text-muted)" }}
                      />
                      <span style={{ color: "var(--text-sub)" }}>{task}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t"
                style={{ borderColor: "var(--card-border)" }}>
                {drop.status === "Ended" ? (
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--text-muted)" }}>
                    <Clock className="w-3 h-3" />
                    Kết thúc {drop.endDate}
                  </div>
                ) : (
                  <div>
                    <p className="text-[10px] mb-1" style={{ color: "var(--text-sub)" }}>
                      Kết thúc {drop.endDate}
                    </p>
                    <CountdownTimer endDate={drop.endDate} />
                  </div>
                )}
                <button
                  onClick={() => handleClaim(drop.id, drop.name)}
                  disabled={drop.status === "Ended"}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
                  style={
                    claimed.includes(drop.id)
                      ? { background: "rgba(0,212,161,0.12)", color: "#059669", border: "1px solid rgba(0,212,161,0.3)" }
                      : drop.status === "Ended"
                      ? { background: "var(--card-border)", color: "var(--text-muted)", cursor: "not-allowed" }
                      : { background: "linear-gradient(135deg,#ff6b35 0%,#f7931e 100%)", color: "#fff" }
                  }
                >
                  {claimed.includes(drop.id) ? (
                    <><CheckCircle2 className="w-4 h-4" /> Đang theo dõi</>
                  ) : drop.status === "Upcoming" ? (
                    <><Zap className="w-4 h-4" /> Nhắc tôi</>
                  ) : (
                    <><Gift className="w-4 h-4" /> Tham gia</>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Guide Section */}
        <div className="mt-16 glass rounded-3xl p-8">
          <h2 className="text-2xl font-bold font-['Space_Grotesk'] mb-6 flex items-center gap-2"
            style={{ color: "var(--text-main)" }}>
            <Zap className="w-6 h-6" style={{ color: "#00d4a1" }} />
            Cách Tham Gia Airdrop Hiệu Quả
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: "01", title: "Chuẩn bị Ví", desc: "Cài đặt MetaMask hoặc Phantom và chuẩn bị một ít ETH/SOL để trả phí giao dịch.", color: "#00d4a1" },
              { step: "02", title: "Hoàn thành Nhiệm vụ", desc: "Thực hiện các tác vụ theo danh sách: bridge, swap, mint hoặc stake token theo yêu cầu.", color: "#3b82f6" },
              { step: "03", title: "Giữ & Chờ đợi", desc: "Duy trì vị thế đến ngày chụp snapshot và nhận token về ví của bạn một cách an toàn.", color: "#ff6b35" },
            ].map((step) => (
              <div key={step.step} className="flex gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold font-['Space_Grotesk'] flex-shrink-0"
                  style={{ background: `${step.color}15`, color: step.color, border: `1px solid ${step.color}30` }}
                >
                  {step.step}
                </div>
                <div>
                  <h3 className="font-semibold mb-1" style={{ color: "var(--text-main)" }}>{step.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-sub)" }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
