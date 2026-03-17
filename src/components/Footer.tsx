import Link from "next/link";
import { Zap, Twitter, Github, Youtube, Disc as Discord, ArrowRight } from "lucide-react";

const footerLinks = {
  "Nội Dung": [
    { label: "Tin Tức Crypto", href: "/news" },
    { label: "Airdrop Tracker", href: "/airdrops" },
    { label: "Sự Kiện", href: "/events" },
    { label: "Khóa Học", href: "/courses" },
  ],
  "Tài Nguyên": [
    { label: "Từ Điển Crypto", href: "#" },
    { label: "Hướng Dẫn Mới", href: "#" },
    { label: "Câu Hỏi Thường Gặp", href: "#" },
    { label: "Cộng Đồng", href: "#" },
  ],
  "Về Chúng Tôi": [
    { label: "Giới Thiệu", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Chính Sách Bảo Mật", href: "#" },
    { label: "Điều Khoản Sử Dụng", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t mt-24" style={{ borderColor: "var(--card-border)" }}>
      {/* Newsletter */}
      <div className="bg-gradient-to-r from-[#00d4a1]/10 via-[#3b82f6]/5 to-[#8b5cf6]/10 border-b" style={{ borderColor: "var(--card-border)" }}>
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold font-['Space_Grotesk'] mb-1" style={{ color: "var(--text-main)" }}>
              Cập nhật tin tức hàng ngày
            </h3>
            <p style={{ color: "var(--text-sub)" }}>Nhận bản tin crypto tiếng Việt mỗi sáng vào hộp thư của bạn</p>
          </div>
          <div className="flex w-full md:w-auto gap-2">
            <input
              type="email"
              placeholder="Nhập email của bạn"
              className="flex-1 md:w-72 px-4 py-2.5 rounded-lg text-sm focus:outline-none focus:border-[#00d4a1]/50"
              style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", color: "var(--text-main)" }}
            />
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#00d4a1] to-cyan-400 text-black font-semibold text-sm hover:opacity-90 transition-opacity whitespace-nowrap">
              Đăng ký <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-400 to-cyan-400 flex items-center justify-center">
                <Zap className="w-5 h-5 text-black" />
              </div>
              <span className="text-xl font-bold font-['Space_Grotesk']">
                <span className="gradient-text-green">Crypto</span>
                <span style={{ color: "var(--text-main)" }}>VN</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-sub)" }}>
              Nền tảng tin tức, airdrop, sự kiện và giáo dục crypto hàng đầu bằng tiếng Việt.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Twitter, href: "#" },
                { icon: Github, href: "#" },
                { icon: Discord, href: "#" },
                { icon: Youtube, href: "#" },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-lg flex items-center justify-center hover:text-[#00d4a1] transition-all"
                  style={{ background: "var(--info-bg)", border: "1px solid var(--card-border)", color: "var(--text-sub)" }}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold mb-4 font-['Space_Grotesk']" style={{ color: "var(--text-main)" }}>{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm hover:text-[#00d4a1] transition-colors"
                      style={{ color: "var(--text-sub)" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>


      </div>
    </footer>
  );
}
