export const personalStory = {
  tagline: "Từ thất bại đến code - Câu chuyện một dev hàng tồn kho",
  subtitle: "Từng là 'học sinh cá tép', thất nghiệp nhiều lần, giờ là Full Stack Developer ở Vinh, Nghệ An. Tôi tin rằng không ai là 'hàng tồn kho' - chỉ cần đủ 'lì đòn' và không bỏ cuộc.",
  heroGreeting: "👋 Xin chào, tôi là Tuấn Anh",
  
  timeline: [
    {
      year: "2015",
      title: "Học sinh cá tép",
      description: "Toán 3 điểm, bị gọi là 'hàng tồn kho'. Tưởng chừng như tương lai đã kết thúc từ đây.",
      icon: "🎓",
      image: "/images/timeline/student.jpg"
    },
    {
      year: "2016-2018", 
      title: "Thất nghiệp liên tiếp",
      description: "Rớt công an, rớt bảo vệ, bán quần áo. Mỗi lần thất bại là một bài học đau đớn nhưng cần thiết.",
      icon: "💼",
      image: "/images/timeline/jobs.jpg"
    },
    {
      year: "2019",
      title: "Khám phá đam mê", 
      description: "Chơi game AOE3, bắt đầu tò mò về lập trình. Câu hỏi 'Làm sao tạo ra game như thế?' đã thay đổi cuộc đời tôi.",
      icon: "🎮",
      image: "/images/timeline/gaming.jpg"
    },
    {
      year: "2020",
      title: "Tự học JavaScript",
      description: "YouTube University, khóa miễn phí. Từng dòng code đầu tiên được viết ra với sự phấn khích vô bờ.",
      icon: "💻", 
      image: "/images/timeline/learning.jpg"
    },
    {
      year: "2021",
      title: "Dev đầu tiên",
      description: "Job bán thời gian, làm thêm shipper. Cuối cùng cũng có ai đó tin tưởng vào khả năng của tôi.",
      icon: "👨‍💻",
      image: "/images/timeline/first-job.jpg"
    },
    {
      year: "2022-2024",
      title: "Full Stack Dev",
      description: "Công ty tại Vinh, dạy học thêm. Giấc mơ trở thành hiện thực, nhưng hành trình vẫn còn dài.",
      icon: "🚀",
      image: "/images/timeline/current.jpg"
    }
  ],

  passions: [
    {
      title: "Gaming",
      icon: "🎮",
      description: "AOE3 là game đầu tiên dạy tôi về logic và strategy. Từ đây tôi học được tư duy thuật toán.",
      color: "from-red-500 to-orange-500"
    },
    {
      title: "Teaching", 
      icon: "👨‍🏫",
      description: "Dạy lập trình miễn phí vào cuối tuần, vì từng khó khăn như thế. Chia sẻ là cách tôi trả ơn cộng đồng.",
      color: "from-blue-500 to-purple-500"  
    },
    {
      title: "Making",
      icon: "🔧", 
      description: "Thích làm những app nhỏ nhỏ mà hữu ích cho đời sống. Code không chỉ để showcase mà để giải quyết vấn đề thực tế.",
      color: "from-green-500 to-teal-500"
    }
  ],

  quotes: [
    {
      text: "Thất bại chỉ là feedback. Bỏ cuộc mới thực sự là thất bại.",
      author: "Tuấn Anh, sau 10 lần bị từ chối xin việc",
      background: "/images/misc/quote-bg.jpg"
    },
    {
      text: "Không ai sinh ra đã biết code. Chỉ cần đủ 'lì đòn' và không ngại thất bại.",
      author: "Tuấn Anh",
      background: "/images/misc/quote-bg-2.jpg"
    }
  ],

  socialLinks: {
    youtube: {
      url: "https://youtube.com/@tuananh-dev",
      label: "YouTube Channel",
      description: "Video coding, chia sẻ kinh nghiệm, live coding",
      stats: "Subscribe để theo dõi journey",
      icon: "📺"
    },
    facebook: {
      url: "https://facebook.com/tuananh.dev", 
      label: "Facebook Page",
      description: "Cập nhật hàng ngày, story đời dev, Q&A",
      stats: "Kết nối trên Facebook",
      icon: "👥"
    },
    linkedin: {
      url: "https://linkedin.com/in/tuananh-dev",
      label: "LinkedIn", 
      description: "Professional updates, networking",
      stats: "Professional networking",
      icon: "💼"
    },
    github: {
      url: "https://github.com/tuananh-dev",
      label: "GitHub",
      description: "Open source projects, code repositories", 
      stats: "Xem code của tôi",
      icon: "⚡"
    },
    email: {
      url: "mailto:contact@tuananh.io.vn",
      label: "Email",
      description: "Liên hệ trực tiếp",
      stats: "Email trực tiếp", 
      icon: "📧"
    }
  },

  newsletter: {
    title: "📧 Nhận tips lập trình mỗi tuần",
    description: "Đăng ký để nhận:",
    benefits: [
      "✅ Roadmap học tập cụ thể",
      "✅ Resources miễn phí chất lượng", 
      "✅ Câu chuyện và bài học từ thực tế",
      "✅ Cơ hội tham gia workshop/live coding"
    ],
    disclaimer: "Không spam, chỉ chia sẻ thật. Hủy đăng ký bất cứ lúc nào.",
    placeholder: "Email của bạn...",
    buttonText: "Đăng ký miễn phí"
  },

  roadmap: {
    title: "🚀 Kế hoạch 2024-2025",
    milestones: [
      {
        period: "Q4/2024",
        items: [
          "📺 Launch YouTube channel nghiêm túc",
          "📖 Viết ebook 'Tự học lập trình từ A-Z'"
        ]
      },
      {
        period: "Q1/2025", 
        items: [
          "🎓 Workshop offline tại Vinh - 'React cho beginners'",
          "🤝 Collaborate với dev local, tạo cộng đồng"
        ]
      },
      {
        period: "Q2-Q3/2025",
        items: [
          "💼 Launch SaaS product đầu tiên", 
          "🌏 Mở rộng ảnh hưởng ra toàn quốc"
        ]
      },
      {
        period: "Long-term",
        items: [
          "🏫 Mở trung tâm đào tạo lập trình tại Nghệ An",
          "🌱 Funding/mentoring cho dev trẻ vùng quê"  
        ]
      }
    ]
  }
};

export const blogPosts = [
  {
    title: "Xin chào, tôi là dev hàng tồn kho",
    excerpt: "Câu chuyện tự học lập trình từ con số 0, thất bại và những bài học. Từ 'cá tép' đến Full Stack Developer.",
    url: "https://tuananhcanhve.blogspot.com/2025/03/xin-chao-toi-la-dev-hang-ton-kho.html",
    date: "2025-03",
    readTime: "5 phút đọc",
    category: "Câu chuyện"
  },
  {
    title: "Tự học JavaScript qua YouTube - Roadmap chi tiết", 
    excerpt: "Từ biến, hàm đến React - lộ trình 6 tháng từ newbie to job ready. Miễn phí 100%.",
    url: "https://tuananhcanhve.blogspot.com/2025/02/tu-hoc-javascript-roadmap.html",
    date: "2025-02",
    readTime: "8 phút đọc", 
    category: "Hướng dẫn"
  },
  {
    title: "Làm sao để không bỏ cuộc khi học code",
    excerpt: "5 tips từ người đã từng muốn bỏ cuộc 100 lần. Mindset và phương pháp để vượt qua giai đoạn khó khăn.",
    url: "https://tuananhcanhve.blogspot.com/2025/01/lam-sao-de-khong-bo-cuoc.html", 
    date: "2025-01",
    readTime: "6 phút đọc",
    category: "Động lực"
  },
  {
    title: "Side project đầu tiên: AI Prompt Generator",
    excerpt: "Tech stack, challenges, và bài học từ dự án đầu tay. Từ ý tưởng đến production.",
    url: "https://tuananhcanhve.blogspot.com/2024/12/side-project-ai-prompt-generator.html",
    date: "2024-12", 
    readTime: "10 phút đọc",
    category: "Dự án"
  },
  {
    title: "Tại sao tôi dạy lập trình miễn phí",
    excerpt: "Chia sẻ kinh nghiệm và kết nối cộng đồng dev Nghệ An. Câu chuyện về việc giving back.",
    url: "https://tuananhcanhve.blogspot.com/2024/11/tai-sao-toi-day-lap-trinh-mien-phi.html",
    date: "2024-11",
    readTime: "4 phút đọc",
    category: "Chia sẻ"
  }
];

export const skillTree = {
  title: "🗺️ Roadmap từ Zero to Hero",
  description: "Hành trình học tập của tôi từ con số 0. Bạn cũng có thể làm được!",
  skills: {
    foundation: {
      title: "Foundation",
      status: "completed", 
      skills: [
        { name: "HTML/CSS", status: "completed", level: 95 },
        { name: "JavaScript Basics", status: "completed", level: 90 },
        { name: "DOM Manipulation", status: "completed", level: 85 },
        { name: "ES6+ Features", status: "completed", level: 90 }
      ]
    },
    frontend: {
      title: "Frontend Journey", 
      status: "current",
      skills: [
        { name: "React Basics", status: "completed", level: 88 },
        { name: "React Hooks", status: "completed", level: 85 },
        { name: "State Management", status: "learning", level: 70 },
        { name: "Testing", status: "planned", level: 30 }
      ]
    },
    backend: {
      title: "Backend Journey",
      status: "current", 
      skills: [
        { name: "Node.js + Express", status: "completed", level: 80 },
        { name: "Database (MongoDB/PostgreSQL)", status: "completed", level: 75 },
        { name: "API Design", status: "completed", level: 85 },
        { name: "DevOps Basics", status: "learning", level: 50 }
      ]
    }
  }
};

export const playground = [
  {
    title: "Todo App Minimal",
    description: "React hooks + localStorage. 50 lines of code.",
    demoUrl: "#",
    codeUrl: "#", 
    tech: ["React", "Hooks", "localStorage"],
    difficulty: "Beginner",
    icon: "🎯"
  },
  {
    title: "Color Palette Generator",
    description: "Random color, copy hex code. Dùng để design.", 
    demoUrl: "#",
    codeUrl: "#",
    tech: ["JavaScript", "CSS", "Clipboard API"],
    difficulty: "Beginner",
    icon: "🎨"
  },
  {
    title: "BMI Calculator", 
    description: "Tính BMI nhanh, responsive design.",
    demoUrl: "#",
    codeUrl: "#",
    tech: ["HTML", "CSS", "JavaScript"],
    difficulty: "Beginner", 
    icon: "🧮"
  },
  {
    title: "GitHub Stats Widget",
    description: "Fetch GitHub API, hiển thị stats đẹp.",
    demoUrl: "#",
    codeUrl: "#",
    tech: ["JavaScript", "GitHub API", "Chart.js"], 
    difficulty: "Intermediate",
    icon: "📊"
  }
];

export const communityMessages = [
  {
    message: "Anh Tuấn dạy rất dễ hiểu, không academic mà thực tế",
    author: "Học viên A",
    location: "Vinh University",
    avatar: "/images/community/student-1.jpg"
  },
  {
    message: "Từ story của anh, em thấy mình cũng có thể làm được",
    author: "Bạn B", 
    location: "chuyển nghề từ kế toán",
    avatar: "/images/community/student-2.jpg"
  },
  {
    message: "Thanks for free tutorial về React hooks!",
    author: "Developer C",
    location: "Hà Nội",
    avatar: "/images/community/dev-1.jpg"
  }
];

export const behindScenes = {
  title: "🎪 Hậu trường làm website này",
  steps: [
    {
      step: "1️⃣",
      title: "Ý tưởng", 
      description: "Portfolio thì ai cũng có, câu chuyện thì chưa ai kể"
    },
    {
      step: "2️⃣",
      title: "Research",
      description: "Đọc 50+ portfolio dev Việt để tìm điểm khác biệt"
    }, 
    {
      step: "3️⃣",
      title: "Design",
      description: "Sketch trên giấy → Figma → Code"
    },
    {
      step: "4️⃣", 
      title: "Content",
      description: "Viết lại story 5 lần để tìm tone of voice đúng"
    },
    {
      step: "5️⃣",
      title: "Code", 
      description: "React + Vite, deploy trên GitHub Pages"
    },
    {
      step: "6️⃣",
      title: "Launch",
      description: "Feedback từ community, iterate dần"
    }
  ]
};