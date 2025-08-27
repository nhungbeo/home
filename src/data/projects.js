export const projects = [
  {
    id: 1,
    name: "AI Prompt Generator",
    url: "https://prompt.tuananh.io.vn",
    description: "Làm để giúp bạn bè tạo prompt cho AI art. Dùng Google Gemini API, hoàn toàn miễn phí. Thực tế là tôi cũng mới tập tành AI nên làm thử.",
    tech: ["React", "Google Gemini API", "Tailwind CSS", "JavaScript"],
    image: "/images/projects/ai-prompt.png",
    github: "https://github.com/tuananh-dev/prompt-generator",
    featured: true,
    category: "AI Tools",
    year: "2024"
  },
  {
    id: 2,
    name: "Website cá nhân này",
    url: "#",
    description: "Website này đây! Từ template cosmic chuyển thành câu chuyện cá nhân. Tự design và code từ đầu, kể story thật chứ không màu mè.",
    tech: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    image: "/images/projects/portfolio.jpg",
    github: "https://github.com/tuananh-dev/home",
    featured: true,
    category: "Web Development",
    year: "2024"
  },
  {
    id: 3,
    name: "E-commerce Platform",
    url: "#",
    description: "Side project bán hàng online cho shop nhỏ. Tích hợp VNPay vì khách Việt Nam quen dùng, không phải Stripe.",
    tech: ["Next.js", "Node.js", "MongoDB", "VNPay"],
    image: "/images/projects/ecommerce.jpg",
    github: "https://github.com/tuananh-dev/ecommerce",
    featured: false,
    category: "Full Stack",
    year: "2023"
  },
  {
    id: 4,
    name: "Task Management App",
    url: "#",
    description: "Ứng dụng quản lý công việc với real-time collaboration và notifications",
    tech: ["Vue.js", "Express.js", "Socket.io", "PostgreSQL"],
    image: "/images/taskmanager.jpg",
    github: "https://github.com/username/task-manager",
    featured: false,
    category: "Full Stack",
    year: "2023"
  },
  {
    id: 5,
    name: "Weather Dashboard",
    url: "#",
    description: "Dashboard thời tiết với data visualization và forecasting",
    tech: ["React", "Chart.js", "OpenWeather API", "CSS3"],
    image: "/images/weather.jpg",
    github: "https://github.com/username/weather-dashboard",
    featured: false,
    category: "API Integration",
    year: "2023"
  }
];

export const categories = [
  "All",
  "AI Tools", 
  "Web Development",
  "Full Stack",
  "API Integration"
];

export const skills = {
  frontend: [
    { name: "React", level: 90, icon: "⚛️" },
    { name: "Vue.js", level: 85, icon: "🍃" },
    { name: "JavaScript", level: 95, icon: "🟨" },
    { name: "TypeScript", level: 80, icon: "🔷" },
    { name: "HTML/CSS", level: 95, icon: "🎨" },
    { name: "Tailwind CSS", level: 90, icon: "💨" }
  ],
  backend: [
    { name: "Node.js", level: 85, icon: "🟢" },
    { name: "Express.js", level: 80, icon: "🚀" },
    { name: "MongoDB", level: 75, icon: "🍃" },
    { name: "PostgreSQL", level: 70, icon: "🐘" },
    { name: "API Design", level: 85, icon: "🔌" }
  ],
  tools: [
    { name: "Git", level: 90, icon: "📝" },
    { name: "VS Code", level: 95, icon: "💙" },
    { name: "Figma", level: 75, icon: "🎨" },
    { name: "Docker", level: 60, icon: "🐳" },
    { name: "AWS", level: 65, icon: "☁️" }
  ]
};

export const blogPosts = [
  {
    id: 1,
    title: "Xin chào, tôi là dev hàng tồn kho",
    category: "Câu chuyện",
    excerpt: "Câu chuyện tự học lập trình từ con số 0, thật bại và những bài học. Từ 'cá tép' đến Full Stack Developer.",
    readTime: "5 phút đọc",
    date: "2025-03",
    slug: "dev-hang-ton-kho",
    tags: ["story", "learning", "motivation"]
  },
  {
    id: 2,
    title: "Tự học JavaScript qua YouTube - Roadmap chi tiết",
    category: "Hướng dẫn",
    excerpt: "Từ biến, hàm đến React - lộ trình 6 tháng từ newbie to job ready. Miễn phí 100%.",
    readTime: "8 phút đọc",
    date: "2025-02",
    slug: "hoc-javascript-youtube",
    tags: ["javascript", "tutorial", "roadmap"]
  },
  {
    id: 3,
    title: "Làm sao để không bỏ cuộc khi học code",
    category: "Động lực",
    excerpt: "5 tips từ người đã từng muốn bỏ cuộc 100 lần. Mindset và phương pháp để vượt qua giai đoạn khó khăn.",
    readTime: "6 phút đọc",
    date: "2025-01",
    slug: "khong-bo-cuoc-khi-hoc-code",
    tags: ["motivation", "mindset", "tips"]
  },
  {
    id: 4,
    title: "Side project đầu tiên: AI Prompt Generator",
    category: "Dự án",
    excerpt: "Tech stack, challenges, và bài học từ dự án đầu tay. Từ ý tưởng đến production.",
    readTime: "10 phút đọc",
    date: "2024-12",
    slug: "side-project-ai-prompt-generator",
    tags: ["project", "ai", "react", "learning"]
  },
  {
    id: 5,
    title: "Tại sao tôi dạy lập trình miễn phí",
    category: "Chia sẻ",
    excerpt: "Chia sẻ kinh nghiệm và kết nối cộng đồng dev Việt Nam. Câu chuyện về việc giving back.",
    readTime: "4 phút đọc",
    date: "2024-11",
    slug: "day-lap-trinh-mien-phi",
    tags: ["sharing", "community", "teaching"]
  }
];

export const personalInfo = {
  name: "Tuấn Anh",
  title: "Full Stack Developer", 
  subtitle: "Từ thất bại đến code - Câu chuyện một dev hàng tồn kho",
  email: "contact@tuananh.io.vn",
  location: "Vietnam",
  avatar: "/images/hero/portrait.jpg",
  bio: "Từng là 'học sinh cá tép', thất nghiệp nhiều lần, giờ là Full Stack Developer. Tôi tin rằng không ai là 'hàng tồn kho' - chỉ cần đủ 'lì đòn' và không bỏ cuộc. Dạy lập trình miễn phí, làm app có ích cho đời sống.",
  social: {
    github: "https://github.com/tuananh-dev",
    linkedin: "https://linkedin.com/in/tuananh-dev", 
    facebook: "https://facebook.com/tuananh.dev",
    youtube: "https://www.youtube.com/@anhnstvlog_studywhithme941",
    email: "mailto:contact@tuananh.io.vn",
    website: "https://tuananh.io.vn"
  }
};