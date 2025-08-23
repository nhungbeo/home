export const projects = [
  {
    id: 1,
    name: "AI Prompt Generator",
    url: "https://prompt.tuananh.io.vn",
    description: "Công cụ tạo prompt mô tả hình ảnh sử dụng AI Google Gemini với nhiều phong cách nghệ thuật",
    tech: ["React", "Google Gemini API", "Tailwind CSS", "JavaScript"],
    image: "/images/prompt-generator.jpg",
    github: "https://github.com/username/prompt-generator",
    featured: true,
    category: "AI Tools",
    year: "2024"
  },
  {
    id: 2,
    name: "Portfolio Website",
    url: "#",
    description: "Website portfolio cá nhân với thiết kế space theme, showcase các dự án và kỹ năng",
    tech: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    image: "/images/portfolio.jpg",
    github: "https://github.com/username/portfolio",
    featured: true,
    category: "Web Development",
    year: "2024"
  },
  {
    id: 3,
    name: "E-commerce Platform",
    url: "#",
    description: "Nền tảng thương mại điện tử với tích hợp thanh toán và quản lý inventory",
    tech: ["Next.js", "Node.js", "MongoDB", "Stripe API"],
    image: "/images/ecommerce.jpg",
    github: "https://github.com/username/ecommerce",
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

export const personalInfo = {
  name: "Tuấn Anh",
  title: "Full Stack Developer", 
  subtitle: "Passionate about creating innovative web solutions",
  email: "contact@tuananh.io.vn",
  location: "Vietnam",
  avatar: "/images/avatar.jpg",
  bio: "Tôi là một Full Stack Developer với niềm đam mê tạo ra những giải pháp web sáng tạo. Với kinh nghiệm phát triển ứng dụng từ frontend đến backend, tôi luôn tìm cách áp dụng công nghệ mới để giải quyết các vấn đề thực tế.",
  social: {
    github: "https://github.com/username",
    linkedin: "https://linkedin.com/in/username", 
    email: "mailto:contact@tuananh.io.vn",
    website: "https://tuananh.io.vn"
  }
};