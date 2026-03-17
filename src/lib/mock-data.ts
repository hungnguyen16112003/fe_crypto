export const trending = [
  { id: 1, rank: 1, name: "Bitcoin", symbol: "BTC", price: 68420.5, change24h: 2.34, change7d: 8.12, marketCap: 1340000000000, volume: 32400000000, sparkline: [60000, 62000, 65000, 63000, 67000, 68000, 68420], logo: "₿", color: "#f97316" },
  { id: 2, rank: 2, name: "Ethereum", symbol: "ETH", price: 3521.8, change24h: 3.67, change7d: 12.5, marketCap: 423000000000, volume: 18200000000, sparkline: [3100, 3200, 3350, 3280, 3450, 3500, 3521], logo: "Ξ", color: "#8b5cf6" },
  { id: 3, rank: 3, name: "Solana", symbol: "SOL", price: 182.4, change24h: -1.23, change7d: 5.8, marketCap: 79000000000, volume: 4300000000, sparkline: [175, 180, 178, 186, 182, 185, 182], logo: "◎", color: "#00d4a1" },
  { id: 4, rank: 4, name: "BNB", symbol: "BNB", price: 412.3, change24h: 1.56, change7d: 6.23, marketCap: 62000000000, volume: 1800000000, sparkline: [390, 400, 405, 408, 410, 415, 412], logo: "⬡", color: "#f59e0b" },
  { id: 5, rank: 5, name: "XRP", symbol: "XRP", price: 0.612, change24h: -0.89, change7d: -2.1, marketCap: 34000000000, volume: 1200000000, sparkline: [0.63, 0.62, 0.61, 0.615, 0.608, 0.615, 0.612], logo: "✕", color: "#3b82f6" },
  { id: 6, rank: 6, name: "Cardano", symbol: "ADA", price: 0.485, change24h: 4.21, change7d: 9.7, marketCap: 17000000000, volume: 620000000, sparkline: [0.44, 0.46, 0.47, 0.48, 0.49, 0.488, 0.485], logo: "₳", color: "#3b82f6" },
  { id: 7, rank: 7, name: "Avalanche", symbol: "AVAX", price: 38.72, change24h: 5.34, change7d: 14.2, marketCap: 16000000000, volume: 890000000, sparkline: [33, 35, 37, 36, 38, 39, 38.72], logo: "🔺", color: "#ef4444" },
  { id: 8, rank: 8, name: "Dogecoin", symbol: "DOGE", price: 0.1432, change24h: -2.15, change7d: 3.4, marketCap: 20000000000, volume: 1400000000, sparkline: [0.148, 0.145, 0.142, 0.147, 0.144, 0.145, 0.1432], logo: "Ð", color: "#f59e0b" },
  { id: 9, rank: 9, name: "Polkadot", symbol: "DOT", price: 7.82, change24h: 2.89, change7d: 11.3, marketCap: 10000000000, volume: 320000000, sparkline: [7.0, 7.2, 7.5, 7.4, 7.7, 7.8, 7.82], logo: "●", color: "#e91e8c" },
  { id: 10, rank: 10, name: "Chainlink", symbol: "LINK", price: 14.56, change24h: 6.12, change7d: 18.4, marketCap: 8800000000, volume: 580000000, sparkline: [12, 13, 13.5, 14, 14.2, 14.5, 14.56], logo: "⬡", color: "#2563eb" },
];

export const news = [
  {
    id: 1,
    title: "Bitcoin Phá Vỡ Đỉnh Lịch Sử Khi Dòng Tiền Tổ Chức Đổ Vào Mạnh",
    summary: "Bitcoin vượt mốc 68.000 USD lần đầu tiên, được thúc đẩy bởi dòng tiền kỷ lục vào các quỹ ETF và sự chấp nhận ngày càng tăng của các tổ chức tài chính lớn.",
    category: "Bitcoin", date: "2 giờ trước", readTime: "5 phút đọc", views: "24.5K",
    image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=600&q=80",
    hot: true, tags: ["BTC", "ATH", "ETF"]
  },
  {
    id: 2,
    title: "Ethereum Nâng Cấp Dencun Giảm Phí Gas Layer 2 Xuống 90%",
    summary: "Bản nâng cấp Ethereum mới nhất đã giảm đáng kể chi phí giao dịch trên các mạng Layer 2, giúp DeFi trở nên dễ tiếp cận hơn bao giờ hết với người dùng mới.",
    category: "Ethereum", date: "4 giờ trước", readTime: "4 phút đọc", views: "18.2K",
    image: "https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=600&q=80",
    hot: true, tags: ["ETH", "L2", "DeFi"]
  },
  {
    id: 3,
    title: "Tổng Giá Trị Khóa (TVL) DeFi Trên Solana Vượt 10 Tỷ USD",
    summary: "Hệ sinh thái DeFi của Solana đạt cột mốc mới với tổng giá trị bị khóa vượt 10 tỷ USD trong bối cảnh giá SOL tăng mạnh và ngày càng nhiều giao thức ra mắt.",
    category: "DeFi", date: "6 giờ trước", readTime: "3 phút đọc", views: "12.1K",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&q=80",
    hot: false, tags: ["SOL", "DeFi", "TVL"]
  },
  {
    id: 4,
    title: "SEC Phê Duyệt Đơn Xin Cấp Phép ETF Ethereum Giao Ngay",
    summary: "Trong một quyết định lịch sử, SEC chấp thuận nhiều đơn xin phép ETF Ethereum giao ngay, mở ra cánh cửa cho dòng vốn tổ chức mới đổ vào thị trường.",
    category: "Pháp lý", date: "8 giờ trước", readTime: "6 phút đọc", views: "31.8K",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80",
    hot: true, tags: ["ETH", "ETF", "SEC"]
  },
  {
    id: 5,
    title: "Binance Ra Mắt Công Cụ Giao Dịch Tích Hợp Trí Tuệ Nhân Tạo",
    summary: "Binance giới thiệu bộ công cụ giao dịch AI tiên tiến bao gồm phân tích tâm lý thị trường và quản lý danh mục tự động dành cho nhà đầu tư cá nhân.",
    category: "Sàn giao dịch", date: "10 giờ trước", readTime: "4 phút đọc", views: "9.3K",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    hot: false, tags: ["BNB", "AI", "Giao dịch"]
  },
  {
    id: 6,
    title: "Lĩnh Vực Game Web3 Thu Hút 500 Triệu USD Đầu Tư Trong Quý 1",
    summary: "Lĩnh vực game blockchain liên tục tăng trưởng mạnh mẽ, thu hút đầu tư khổng lồ từ các quỹ đầu tư mạo hiểm hàng đầu toàn cầu trong những tháng đầu năm 2024.",
    category: "Gaming", date: "12 giờ trước", readTime: "3 phút đọc", views: "7.6K",
    image: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=600&q=80",
    hot: false, tags: ["GameFi", "Web3", "NFT"]
  },
];

export const airdrops = [
  {
    id: 1, name: "LayerZero", symbol: "ZRO", logo: "🌐", status: "Active",
    estimatedValue: "$500 - $5.000", endDate: "2024-04-30", participants: "450K",
    category: "Infrastructure", difficulty: "Medium",
    description: "Giao thức nhắn tin xuyên chuỗi. Hoàn thành các tác vụ bridge trên nhiều blockchain khác nhau để điều kiện nhận airdrop.",
    tasks: ["Bridge tài sản 5+ lần", "Tương tác với 5 dApp khác nhau", "Nắm giữ ít nhất 0.1 ETH"],
    color: "#8b5cf6"
  },
  {
    id: 2, name: "zkSync Era", symbol: "ZK", logo: "⚡", status: "Active",
    estimatedValue: "$200 - $3.000", endDate: "2024-05-15", participants: "2.1M",
    category: "Layer 2", difficulty: "Easy",
    description: "Giải pháp mở rộng Layer 2 cho Ethereum. Sử dụng mainnet zkSync để thực hiện các giao dịch và tương tác với hệ sinh thái.",
    tasks: ["Thực hiện 10+ giao dịch", "Dùng các dApp bản địa", "Bridge ETH từ Ethereum sang"],
    color: "#3b82f6"
  },
  {
    id: 3, name: "Linea", symbol: "LINEA", logo: "🔷", status: "Active",
    estimatedValue: "$100 - $2.000", endDate: "2024-06-01", participants: "890K",
    category: "Layer 2", difficulty: "Easy",
    description: "zkEVM rollup của ConsenSys. Hoàn thành các nhiệm vụ trên mainnet Linea để đủ điều kiện nhận token airdrop.",
    tasks: ["Bridge sang Linea", "Swap trên DEX", "Mint NFT trên Linea"],
    color: "#06b6d4"
  },
  {
    id: 4, name: "Scroll", symbol: "SCR", logo: "📜", status: "Ended",
    estimatedValue: "$50 - $1.500", endDate: "2024-03-01", participants: "1.2M",
    category: "Layer 2", difficulty: "Medium",
    description: "zkRollup tương thích EVM. Snapshot đã được chụp, người dùng đủ điều kiện có thể kiểm tra và nhận token.",
    tasks: ["Đã hoàn thành ✓", "Có thể nhận token", "Kiểm tra điều kiện nhận"],
    color: "#f97316"
  },
  {
    id: 5, name: "EigenLayer", symbol: "EIGEN", logo: "🔹", status: "Upcoming",
    estimatedValue: "$500 - $10.000", endDate: "2024-07-01", participants: "320K",
    category: "Restaking", difficulty: "Hard",
    description: "Giao thức restaking trên Ethereum. Restake ETH hoặc LST để tích lũy điểm và đủ điều kiện nhận token EIGEN.",
    tasks: ["Restake 1+ ETH", "Duy trì 30+ ngày", "Mời 3 bạn bè tham gia"],
    color: "#00d4a1"
  },
  {
    id: 6, name: "Hyperliquid", symbol: "HYPE", logo: "💧", status: "Active",
    estimatedValue: "$1.000 - $20.000", endDate: "2024-05-30", participants: "180K",
    category: "DEX", difficulty: "Medium",
    description: "Sàn giao dịch hợp đồng vĩnh viễn hoàn toàn on-chain. Giao dịch để tích lũy điểm và nhận phần thưởng HYPE.",
    tasks: ["Giao dịch khối lượng $10K+", "Giữ lệnh mở 7 ngày", "Mời trader khác tham gia"],
    color: "#00d4a1"
  },
];

export const events = [
  {
    id: 1, title: "Bitcoin 2024 – Hội Nghị Nashville", type: "Conference",
    date: "25 – 27 tháng 7, 2024", location: "Nashville, TN, Mỹ", virtual: false,
    image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=600&q=80",
    speaker: "Michael Saylor, Jack Dorsey", price: "$999", attendees: "25.000",
    description: "Hội nghị Bitcoin lớn nhất thế giới, quy tụ các nhà đổi mới, nhà đầu tư và người đam mê từ khắp nơi trên thế giới.",
    tags: ["Bitcoin", "Hội nghị", "Trực tiếp"]
  },
  {
    id: 2, title: "ETHGlobal Hackathon 2024", type: "Hackathon",
    date: "17 – 19 tháng 5, 2024", location: "San Francisco, CA", virtual: false,
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80",
    speaker: "Vitalik Buterin", price: "Miễn phí", attendees: "2.000+",
    description: "Hackathon Ethereum hàng đầu thế giới. Xây dựng thế hệ ứng dụng Web3 tiếp theo cùng cộng đồng developer toàn cầu.",
    tags: ["Ethereum", "Hackathon", "Lập trình"]
  },
  {
    id: 3, title: "Binance Blockchain Week", type: "Conference",
    date: "10 – 12 tháng 6, 2024", location: "Dubai, UAE", virtual: false,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    speaker: "CZ, Richard Teng", price: "$500", attendees: "10.000",
    description: "Sự kiện thường niên lớn nhất của Binance, quy tụ những tên tuổi có ảnh hưởng nhất trong thế giới crypto.",
    tags: ["BNB", "DeFi", "Web3"]
  },
  {
    id: 4, title: "DeFi Summit Trực Tuyến 2024", type: "Virtual",
    date: "20 tháng 4, 2024", location: "Trực tuyến", virtual: true,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80",
    speaker: "Andre Cronje, Hayden Adams", price: "Miễn phí", attendees: "50.000+",
    description: "Sự kiện trực tuyến toàn diện về các xu hướng mới nhất trong tài chính phi tập trung – dành cho cả người mới lẫn chuyên gia.",
    tags: ["DeFi", "Trực tuyến", "Miễn phí"]
  },
  {
    id: 5, title: "NFT NYC 2024", type: "Conference",
    date: "3 – 5 tháng 4, 2024", location: "New York, NY", virtual: false,
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80",
    speaker: "Nhiều nghệ sĩ & nhà sưu tập", price: "$699", attendees: "8.000",
    description: "Hội nghị NFT và nghệ thuật kỹ thuật số hàng đầu thế giới, nơi gặp gỡ các nghệ sĩ, nhà sưu tập và nhà đầu tư.",
    tags: ["NFT", "Nghệ thuật", "Web3"]
  },
  {
    id: 6, title: "Solana Breakpoint 2024", type: "Conference",
    date: "20 – 22 tháng 9, 2024", location: "Singapore", virtual: false,
    image: "https://images.unsplash.com/photo-1546422904-90eab23c3d7e?w=600&q=80",
    speaker: "Anatoly Yakovenko", price: "$450", attendees: "5.000",
    description: "Hội nghị thường niên của Solana, bao gồm công cụ dành cho developer, DeFi và sự phát triển của hệ sinh thái Solana tại châu Á.",
    tags: ["Solana", "Lập trình", "Châu Á"]
  },
];

export const courses = [
  {
    id: 1,
    title: "Bitcoin & Crypto: Hướng Dẫn Toàn Diện Cho Người Mới 2024",
    instructor: "Alex Thompson",
    level: "Beginner",
    duration: "12 giờ",
    lessons: 48,
    students: "125K",
    rating: 4.8,
    reviews: 8420,
    price: "$0",
    originalPrice: "$99",
    category: "Bitcoin",
    image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=600&q=80",
    trending: true,
    free: true,
    topics: ["Bitcoin là gì?", "Blockchain cơ bản", "Ví điện tử & Bảo mật", "Kiến thức giao dịch đầu tiên"]
  },
  {
    id: 2,
    title: "Chinh Phục DeFi: Yield Farming, Thanh Khoản & Phân Tích Giao Thức",
    instructor: "Sarah Chen",
    level: "Advanced",
    duration: "18 giờ",
    lessons: 72,
    students: "45K",
    rating: 4.9,
    reviews: 3210,
    price: "$79",
    originalPrice: "$199",
    category: "DeFi",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&q=80",
    trending: true,
    free: false,
    topics: ["Cơ chế AMM", "Chiến lược yield", "Quản lý rủi ro", "Đánh giá giao thức DeFi"]
  },
  {
    id: 3,
    title: "Lập Trình Solidity & Smart Contract Từ Zero Đến Hero",
    instructor: "Marcus Wei",
    level: "Intermediate",
    duration: "25 giờ",
    lessons: 96,
    students: "78K",
    rating: 4.7,
    reviews: 5630,
    price: "$89",
    originalPrice: "$249",
    category: "Development",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    trending: false,
    free: false,
    topics: ["Cú pháp Solidity", "Viết Smart Contract", "OpenZeppelin", "Kiểm tra bảo mật code"]
  },
  {
    id: 4,
    title: "Tạo, Mint & Kinh Doanh NFT – Khóa Học Đầy Đủ",
    instructor: "Emma Rodriguez",
    level: "Beginner",
    duration: "8 giờ",
    lessons: 32,
    students: "92K",
    rating: 4.6,
    reviews: 6120,
    price: "$49",
    originalPrice: "$149",
    category: "NFT",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80",
    trending: false,
    free: false,
    topics: ["NFT là gì?", "Tạo nghệ thuật số", "Mint trên OpenSea", "Chiến lược marketing NFT"]
  },
  {
    id: 5,
    title: "Phân Tích Kỹ Thuật & Chiến Lược Giao Dịch Crypto",
    instructor: "David Park",
    level: "Intermediate",
    duration: "20 giờ",
    lessons: 80,
    students: "210K",
    rating: 4.8,
    reviews: 15420,
    price: "$0",
    originalPrice: "$179",
    category: "Trading",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80",
    trending: true,
    free: true,
    topics: ["Mô hình nến & biểu đồ", "Các chỉ báo quan trọng", "Quản lý vốn", "Tâm lý giao dịch"]
  },
  {
    id: 6,
    title: "Phát Triển Web3: Xây Dựng dApp Trên Ethereum & Solana",
    instructor: "James Liu",
    level: "Advanced",
    duration: "30 giờ",
    lessons: 120,
    students: "34K",
    rating: 4.9,
    reviews: 2870,
    price: "$129",
    originalPrice: "$299",
    category: "Development",
    image: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=600&q=80",
    trending: true,
    free: false,
    topics: ["React + ethers.js", "Wagmi hooks", "Lập trình Solana", "Lưu trữ IPFS"]
  },
];

export const marketStats = {
  totalMarketCap: 2.48,
  totalVolume24h: 98.4,
  btcDominance: 54.2,
  ethDominance: 17.8,
  activeCryptocurrencies: 22847,
  marketCapChange: 3.21,
};

export const featuredCoins = [
  { name: "Bitcoin", symbol: "BTC", price: 68420, change: 2.34, logo: "₿", color: "#f97316" },
  { name: "Ethereum", symbol: "ETH", price: 3521, change: 3.67, logo: "Ξ", color: "#8b5cf6" },
  { name: "Solana", symbol: "SOL", price: 182.4, change: -1.23, logo: "◎", color: "#00d4a1" },
  { name: "BNB", symbol: "BNB", price: 412.3, change: 1.56, logo: "⬡", color: "#f59e0b" },
  { name: "Avalanche", symbol: "AVAX", price: 38.72, change: 5.34, logo: "🔺", color: "#ef4444" },
  { name: "Chainlink", symbol: "LINK", price: 14.56, change: 6.12, logo: "⬡", color: "#2563eb" },
];
