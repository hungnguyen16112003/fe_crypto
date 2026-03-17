"use client";
import { Phone, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function FloatButtons() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div
      className="fixed bottom-6 right-5 z-50 flex flex-col items-center gap-3"
      aria-label="Nút nhanh"
    >
      {/* Scroll to Top – chỉ hiện khi đã cuộn xuống */}
      <button
        onClick={scrollToTop}
        aria-label="Cuộn lên đầu trang"
        className="group relative flex items-center justify-center rounded-full shadow-xl transition-all duration-300 hover:scale-110 active:scale-95"
        style={{
          width: 52,
          height: 52,
          background: "var(--card-bg)",
          border: "1.5px solid var(--card-border)",
          boxShadow: "0 4px 18px rgba(0,0,0,.18)",
          opacity: visible ? 1 : 0,
          pointerEvents: visible ? "auto" : "none",
          transform: visible ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 0.3s ease, transform 0.3s ease",
        }}
      >
        <ArrowUp className="w-5 h-5" style={{ color: "var(--primary)" }} />
        {/* Tooltip */}
        <span
          className="absolute right-14 whitespace-nowrap text-xs font-semibold px-2.5 py-1 rounded-lg pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150"
          style={{
            background: "var(--card-bg)",
            color: "var(--text-main)",
            border: "1px solid var(--card-border)",
            boxShadow: "0 2px 8px rgba(0,0,0,.15)",
          }}
        >
          Lên đầu
        </span>
      </button>

      {/* Phone */}
      <a
        href="tel:+84000000000"
        aria-label="Gọi điện thoại"
        className="group relative flex items-center justify-center rounded-full shadow-xl transition-all duration-200 hover:scale-110 active:scale-95"
        style={{
          width: 52,
          height: 52,
          background: "linear-gradient(135deg,#00d4a1 0%,#06b6d4 100%)",
          boxShadow: "0 4px 18px rgba(0,212,161,.50)",
        }}
      >
        {/* Ring animation */}
        <span
          className="absolute inset-0 rounded-full animate-ping opacity-30"
          style={{ background: "#00d4a1" }}
        />
        <Phone className="w-5 h-5 text-white relative z-10" />
        {/* Tooltip */}
        <span
          className="absolute right-14 whitespace-nowrap text-xs font-semibold px-2.5 py-1 rounded-lg pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150"
          style={{
            background: "#00d4a1",
            color: "#000",
            boxShadow: "0 2px 8px rgba(0,0,0,.2)",
          }}
        >
          Gọi ngay
        </span>
      </a>
    </div>
  );
}
