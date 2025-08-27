# Cá nhân hóa Website - Tuấn Anh
*Kế hoạch tổng thể chuyển đổi từ portfolio thành website câu chuyện cá nhân*

---

## 1. Mục tiêu & đối tượng

### 🎯 Mục tiêu website
- **Kể câu chuyện cá nhân**: Từ thất bại đến thành công, truyền cảm hứng cho những người đang khó khăn
- **Xây dựng thương hiệu cá nhân**: Tuấn Anh - Dev tự học, chân thật, gần gũi
- **Dẫn traffic cross-platform**: Website → YouTube, Facebook, Blog Blogspot
- **Showcase dự án có ý nghĩa**: Không chỉ code mà còn giải quyết vấn đề thực tế
- **Tạo cộng đồng học tập**: Kết nối với những người cùng đam mê và khó khăn

### 👥 Chân dung người xem

**Đối tượng chính (70%)**:
- **Độ tuổi**: 25-45 tuổi
- **Hoàn cảnh**: Phụ huynh, người đi làm muốn chuyển nghề, học sinh/sinh viên gặp khó khăn
- **Quan tâm**: Học lập trình, AI, câu chuyện truyền cảm hứng
- **Tâm lý**: Cần động lực, muốn thay đổi nhưng lo sợ, tìm kiếm người cùng hoàn cảnh

**Đối tượng phụ (30%)**:
- **Developer/đồng nghiệp**: Tìm hiểu về kỹ năng, dự án collaboration
- **Nhà tuyển dụng**: Đánh giá năng lực và phong cách làm việc
- **Cộng đồng tech**: Share kinh nghiệm, networking

---

## 2. Giọng điệu & thông điệp cốt lõi

### 🏷️ Tagline (3 phương án)
1. **"Từ thất bại đến code - Câu chuyện một dev hàng tồn kho"**
2. **"Lì đòn với code, chia sẻ thật với đời"**
3. **"Developer tự học - Học mãi, share mãi, không bỏ cuộc"**

### 💭 5 thông điệp cốt lõi
1. **Thất bại không định nghĩa bạn** - Quan trọng là "lì đòn" và không bỏ cuộc
2. **Học lập trình không bao giờ quá muộn** - Tự học từ YouTube, miễn phí, hiệu quả
3. **Chia sẻ chân thật, không màu mè** - Kể về thất bại, khó khăn, không chỉ highlight
4. **Code để giải quyết vấn đề thực tế** - Làm app có ích, không chỉ demo
5. **Xây cộng đồng học tập cùng nhau** - Dạy miễn phí, support newbie

---

## 3. Sitemap & kiến trúc thông tin

### 🗺️ Cấu trúc điều hướng đề xuất
```
Home (/) 
├── 15 sections liền mạch với anchor navigation
├── Projects (/projects hoặc #projects)
├── Stories (/stories hoặc #stories) 
├── Social Hub (/social hoặc #social)
├── Gallery (/gallery hoặc #gallery)
├── About (/about hoặc #about)
├── Contact + Newsletter (/contact hoặc #contact)
├── Playground (/playground hoặc #playground)
└── Roadmap (/roadmap hoặc #roadmap)
```

### 🔗 URL Slug đề xuất
- `/` - Trang chủ (15 sections)
- `/#hero` - Hero section 
- `/#timeline` - Hành trình
- `/#projects` - Dự án
- `/#stories` - Blog/Câu chuyện
- `/#social` - Mạng xã hội
- `/#gallery` - Ảnh đời thường
- `/#contact` - Liên hệ
- `/#playground` - Demo/Thử nghiệm

---

## 4. Wireframe từng section (Trang chủ)

### (01) 🚀 Hero "Câu chuyện cá nhân"
**Mục đích**: Tạo ấn tượng đầu, thu hút và giới thiệu tổng quan

**Layout**:
- Background: Giữ cosmic theme nhưng warm hơn
- Avatar: Ảnh chân dung chuyên nghiệp nhưng thân thiện
- Headline: Tagline chính + subtitle
- CTA primary: "Đọc câu chuyện" → scroll to timeline
- CTA secondary: "Xem dự án" → scroll to projects

**Nội dung mẫu**:
```
👋 Xin chào, tôi là Tuấn Anh

Từ thất bại đến code - Câu chuyện một dev hàng tồn kho

Từng là "học sinh cá tép", thất nghiệp nhiều lần, giờ là Full Stack Developer ở Vinh, Nghệ An. 
Tôi tin rằng không ai là "hàng tồn kho" - chỉ cần đủ "lì đòn" và không bỏ cuộc.

[Đọc câu chuyện] [Xem dự án]
```

**Component**: `<NewHero />` - Thay thế Hero.jsx hiện tại

---

### (02) ⏰ Timeline "Hành trình của tôi"
**Mục đích**: Kể chi tiết story arc từ thất bại đến thành công

**Layout**: Vertical timeline với 5-7 milestones quan trọng
- Icon + năm + title + mô tả ngắn
- Responsive: mobile sẽ stack vertical

**Nội dung mẫu**:
```
🎓 2015: "Học sinh cá tép" - Toán 3 điểm, bị gọi là "hàng tồn kho"
💼 2016-2018: Thất nghiệp liên tiếp - Rớt công an, rớt bảo vệ, bán quần áo
🎮 2019: Khám phá đam mê - Chơi game AOE3, bắt đầu tò mò về lập trình  
💻 2020: Tự học JavaScript - YouTube University, khóa miễn phí
👨‍💻 2021: Dev đầu tiên - Job bán thời gian, làm thêm shipper
🚀 2022-2024: Full Stack Dev - Công ty tại Vinh, dạy học thêm
```

**Component**: `<Timeline />` - Component mới

---

### (03) ❤️ Góc "Đam mê & sở thích"
**Mục đích**: Humanize, cho thấy con người thật

**Layout**: Grid 3 cột (mobile: 1 cột)
- Icon lớn + tiêu đề + mô tả ngắn

**Nội dung mẫu**:
```
🎮 Gaming: "AOE3 là game đầu tiên dạy tôi về logic và strategy"
👨‍🏫 Teaching: "Dạy lập trình miễn phí vào cuối tuần, vì từng khó khăn như thế"
🔧 Making: "Thích làm những app nhỏ nhỏ mà hữu ích cho đời sống"
```

**Component**: `<PassionsGrid />` - Component mới

---

### (04) 💼 Showcase "Dự án cá nhân"
**Mục đích**: Thể hiện kỹ năng qua sản phẩm thực tế

**Layout**: Giữ grid hiện tại, cải thiện copy và thêm context

**Nội dung mẫu** (cập nhật từ data hiện có):
```
🤖 AI Prompt Generator
"Làm để giúp bạn bè tạo prompt cho AI art. Dùng Google Gemini API, hoàn toàn miễn phí."
Tech: React, Google Gemini API, Tailwind CSS
[Xem demo] [GitHub]

💼 Portfolio Website  
"Website này đây! Từ template cosmic chuyển thành câu chuyện cá nhân."
Tech: React, Vite, Tailwind CSS
[Đang xem] [GitHub]

🛒 E-commerce Platform *[placeholder]*
"Side project bán hàng online cho shop nhỏ ở Vinh. Tích hợp VNPay."
Tech: Next.js, Node.js, MongoDB, VNPay
[Demo] [Case study]
```

**Component**: Cải thiện `<Projects />` hiện có với copy mới

---

### (05) 📖 Blog/Stories "Kể chuyện Dev"
**Mục đích**: Link đến blog Blogspot, tạo content funnel

**Layout**: List 5 bài latest + CTA "Đọc thêm trên blog"

**Nội dung mẫu**:
```
📝 "Xin chào, tôi là dev hàng tồn kho" 
Câu chuyện tự học lập trình từ con số 0, thất bại và những bài học.
[Đọc tiếp trên Blogspot →]

💡 "Tự học JavaScript qua YouTube - Roadmap chi tiết"
Từ biến, hàm đến React - lộ trình 6 tháng từ newbie to job ready.
[Đọc tiếp →]

🎯 "Làm sao để không bỏ cuộc khi học code"
5 tips từ người đã từng muốn bỏ cuộc 100 lần.
[Đọc tiếp →]

🚀 "Side project đầu tiên: AI Prompt Generator"
Tech stack, challenges, và bài học từ dự án đầu tay.
[Đọc tiếp →]

👨‍🏫 "Tại sao tôi dạy lập trình miễn phí"
Chia sẻ kinh nghiệm và kết nối cộng đồng dev Nghệ An.
[Đọc tiếp →]
```

**Component**: `<BlogPreview />` - Component mới

---

### (06) 🎬 Video giới thiệu
**Mục đích**: Personal touch, dẫn traffic YouTube

**Layout**: Centered YouTube embed + description

**Nội dung mẫu**:
```
🎬 "5 phút hiểu về hành trình dev tự học"
Nghe chính tôi kể về những thất bại, bài học và định hướng tương lai.

[YouTube embed placeholder - sẽ cần quay video]

Đừng quên subscribe kênh YouTube để cập nhật video mới về lập trình, 
chia sẻ kinh nghiệm, và những câu chuyện thật của một dev Việt.

[Subscribe YouTube →]
```

**Component**: `<IntroVideo />` - Component mới

---

### (07) 🌐 Social Hub
**Mục đích**: Tập hợp tất cả kênh social, tăng follower

**Layout**: Grid 4 cards với icon, stats và CTA

**Nội dung mẫu**:
```
📺 YouTube Channel
"Video coding, chia sẻ kinh nghiệm, live coding"  
*[link-youtube]*
[Subscribe →]

👥 Facebook Page  
"Cập nhật hàng ngày, story đời dev, Q&A"
*[link-facebook]*  
[Follow →]

💼 LinkedIn
"Professional updates, networking"
*[link-linkedin]*
[Connect →]

⚡ GitHub
"Open source projects, code repositories"
*[link-github]*
[Follow →]
```

**Component**: `<SocialHub />` - Component mới

---

### (08) 📷 Gallery "Ảnh đời thường"
**Mục đích**: Humanize, cho thấy cuộc sống thật

**Layout**: Masonry grid hoặc Instagram-style grid

**Nội dung mẫu**:
```
Góc nhìn đời thường của một dev ở Vinh 📸

*[Placeholder - cần ảnh thật]:*
- Setup workspace tại nhà
- Cafe code buổi chiều 
- Dạy học cuối tuần
- Gaming AOE3 thư giãn
- Góc đọc sách công nghệ
- Ảnh với học viên
```

**Component**: `<LifeGallery />` - Component mới

---

### (09) 💬 Quote/Triết lý sống
**Mục đích**: Inspirational, memorable message

**Layout**: Centered quote với background đẹp

**Nội dung mẫu**:
```
💭 "Thất bại chỉ là feedback. 
Bỏ cuộc mới thực sự là thất bại."

- Tuấn Anh, sau 10 lần bị từ chối xin việc

[Đọc thêm câu chuyện →]
```

**Component**: `<InspirationalQuote />` - Component mới

---

### (10) 📧 Newsletter/Kết nối
**Mục đích**: Build email list, direct communication

**Layout**: Form đăng ký + value proposition

**Nội dung mẫu**:
```
📧 Nhận tips lập trình mỗi tuần

Đăng ký để nhận:
✅ Roadmap học tập cụ thể  
✅ Resources miễn phí chất lượng
✅ Câu chuyện và bài học từ thực tế
✅ Cơ hội tham gia workshop/live coding

[Email của bạn...] [Đăng ký miễn phí]

"Không spam, chỉ chia sẻ thật. Hủy đăng ký bất cứ lúc nào."
```

**Component**: `<NewsletterSignup />` - Component mới

---

### (11) 🌳 Bản đồ hành trình học tập (Skill Tree)
**Mục đích**: Visual learning path, educational content

**Layout**: Interactive skill tree hoặc roadmap visual

**Nối dung mẫu**:
```
🗺️ Roadmap từ Zero to Hero

HTML/CSS (✅ Hoàn thành)
├── JavaScript Basics (✅ Hoàn thành)  
├── DOM Manipulation (✅ Hoàn thành)
├── ES6+ Features (✅ Hoàn thành)
└── React Ecosystem (🔄 Đang học)
    ├── React Hooks (✅ Hoàn thành)
    ├── State Management (📚 Đang học) 
    └── Testing (🎯 Kế hoạch)

Backend Journey (🚀 Hiện tại)
├── Node.js + Express (✅ Hoàn thành)
├── Database (MongoDB/PostgreSQL) (✅ Hoàn thành) 
└── DevOps Basics (📚 Đang học)

[Download roadmap chi tiết →]
```

**Component**: `<SkillTree />` - Component mới

---

### (12) 🎮 Playground thử nghiệm
**Mục đích**: Interactive demos, show skills

**Layout**: Grid small demos với preview

**Nội dung mẫu**:
```
🔬 Code Playground - Thử ngay không cần setup

🎯 Todo App Minimal
"React hooks + localStorage. 50 lines of code."
[Try it →] [View code →]

🎨 Color Palette Generator  
"Random color, copy hex code. Dùng để design."
[Try it →] [View code →]

🧮 BMI Calculator
"Tính BMI nhanh, responsive design."
[Try it →] [View code →]

📊 GitHub Stats Widget *[placeholder]*
"Fetch GitHub API, hiển thị stats đẹp."
[Try it →] [View code →]
```

**Component**: `<CodePlayground />` - Component mới

---

### (13) 🎨 Wall of Inspirations
**Mục đích**: Community engagement, social proof

**Layout**: Grid testimonials + quotes từ mentees

**Nội dung mẫu**:
```
💌 Những lời động viên từ cộng đồng

"Anh Tuấn dạy rất dễ hiểu, không academic mà thực tế"
- Học viên A, Vinh University

"Từ story của anh, em thấy mình cũng có thể làm được"  
- Bạn B, chuyển nghề từ kế toán

"Thanks for free tutorial về React hooks!"
- Developer C, Hà Nội

[Gửi lời nhắn cho tôi →]
```

**Component**: `<CommunityWall />` - Component mới

---

### (14) 🎬 Behind the Scenes
**Mục đích**: Show process, build trust

**Layout**: Timeline hoặc step-by-step process

**Nội dung mẫu**:
```
🎪 Hậu trường làm website này

1️⃣ **Ý tưởng**: "Portfolio thì ai cũng có, câu chuyện thì chưa ai kể"
2️⃣ **Research**: Đọc 50+ portfolio dev Việt để tìm điểm khác biệt  
3️⃣ **Design**: Sketch trên giấy → Figma → Code
4️⃣ **Content**: Viết lại story 5 lần để tìm tone of voice đúng
5️⃣ **Code**: React + Vite, deploy trên GitHub Pages
6️⃣ **Launch**: Feedback từ community, iterate dần

[Xem wireframe gốc →] [Timeline chi tiết →]
```

**Component**: `<BehindScenes />` - Component mới

---

### (15) 🗺️ Roadmap tương lai
**Mục đích**: Show ambition, invite collaboration

**Layout**: Timeline horizontal với milestones

**Nội dung mẫu**:
```
🚀 Kế hoạch 2024-2025

Q4/2024: 
📺 Launch YouTube channel nghiêm túc
📖 Viết ebook "Tự học lập trình từ A-Z"

Q1/2025:
🎓 Workshop offline tại Vinh - "React cho beginners"  
🤝 Collaborate với dev local, tạo cộng đồng

Q2-Q3/2025:
💼 Launch SaaS product đầu tiên
🌏 Mở rộng ảnh hưởng ra toàn quốc

Long-term:
🏫 Mở trung tâm đào tạo lập trình tại Nghệ An
🌱 Funding/mentoring cho dev trẻ vùng quê

[Tham gia cùng tôi →]
```

**Component**: `<FutureRoadmap />` - Component mới

---

## 5. Kết nối mạng xã hội & CTA

### 📍 Vị trí đặt social links
- **Header**: Icon nhỏ, always visible
- **Social Hub section**: Cards lớn với stats
- **Footer**: Text links + icons
- **Floating sidebar**: Sticky social bar (optional)

### 📝 Văn bản CTA ngắn
```
📺 "Subscribe để theo dõi journey"
👥 "Kết nối trên Facebook"  
💼 "Professional networking"
⚡ "Xem code của tôi"
📧 "Email trực tiếp"
```

### 🔗 Template links (thay URL thật sau)
- YouTube: `[link-youtube]` → https://youtube.com/@tuananh-dev
- Facebook: `[link-facebook]` → https://facebook.com/tuananh.dev  
- LinkedIn: `[link-linkedin]` → https://linkedin.com/in/tuananh-dev
- GitHub: `[link-github]` → https://github.com/tuananh-dev
- Blog: `[link-blog]` → https://tuananhcanhve.blogspot.com
- Email: `contact@tuananh.io.vn`

---

## 6. Hình ảnh minh họa (Art Direction & Asset List)

### 🎨 Art Direction
**Theme**: Giữ cosmic background nhưng điều chỉnh ấm hơn
- **Màu chủ đạo**: Purple gradients + warm orange accents
- **Style**: Professional nhưng approachable, authentic
- **Mood**: Inspiring, optimistic, "can-do" attitude

### 📋 Asset Checklist

#### Hero Section
- `hero-portrait.jpg` - 800x800px, square crop, professional but friendly
- `hero-bg-warm.jpg` - 1920x1080px, cosmic background với warm tones

#### Timeline  
- `timeline-student.jpg` - 400x300px, ảnh thời học sinh (có thể blur face)
- `timeline-jobs.jpg` - 400x300px, workplace photos collage
- `timeline-learning.jpg` - 400x300px, setup học tập tại nhà
- `timeline-first-job.jpg` - 400x300px, working setup
- `timeline-current.jpg` - 400x300px, current workspace

#### Projects
- `project-ai-prompt.jpg` - 600x400px, screenshot app hoặc mockup
- `project-portfolio.jpg` - 600x400px, screenshot website này
- `project-ecommerce.jpg` - 600x400px, mockup hoặc screenshot *[cần tạo]*

#### Gallery (Life photos)
- `life-workspace.jpg` - 400x400px, góc làm việc tại nhà
- `life-teaching.jpg` - 400x400px, dạy học (có thể blur faces)
- `life-gaming.jpg` - 400x400px, setup gaming AOE3
- `life-coffee-code.jpg` - 400x400px, code tại café
- `life-books.jpg` - 400x400px, góc đọc sách tech
- `life-portrait-casual.jpg` - 400x400px, ảnh cá nhân tự nhiên

#### Video & Social
- `youtube-thumbnail.jpg` - 1280x720px, thumbnail cho intro video
- `social-youtube.jpg` - 300x200px, channel art preview
- `social-facebook.jpg` - 300x200px, page preview  
- `social-github.jpg` - 300x200px, profile preview

### 📁 Cấu trúc thư mục
```
/public/images/
├── hero/
│   ├── portrait.jpg
│   └── bg-warm.jpg
├── timeline/  
│   ├── student.jpg
│   ├── jobs.jpg
│   └── current.jpg
├── projects/
│   ├── ai-prompt.jpg
│   ├── portfolio.jpg
│   └── ecommerce.jpg  
├── gallery/
│   ├── workspace.jpg
│   ├── teaching.jpg
│   └── gaming.jpg
├── social/
│   ├── youtube.jpg
│   ├── facebook.jpg
│   └── github.jpg
└── misc/
    ├── quote-bg.jpg
    └── icons/
```

### 📸 Ảnh cần chụp/tạo
**Ưu tiên cao (P0)**:
- [ ] Portrait chính thức cho Hero
- [ ] Current workspace setup
- [ ] Screenshot dự án AI Prompt Generator

**Ưu tiên trung bình (P1)**:  
- [ ] Ảnh dạy học (nếu có)
- [ ] Setup gaming/thư giãn
- [ ] Ảnh cafe code

**Ưu tiên thấp (P2)**:
- [ ] Social media previews
- [ ] Behind-scenes photos
- [ ] Archive photos từ thời học sinh/đi làm cũ

---

## 7. SEO & chia sẻ

### 🏷️ Meta Tags đề xuất

**Title**: `Tuấn Anh - Full Stack Developer | Từ thất bại đến thành công`

**Meta Description**: 
```
Câu chuyện của Tuấn Anh - dev tự học từ Nghệ An. Từ "hàng tồn kho" thành Full Stack Developer. 
Chia sẻ kinh nghiệm lập trình, dự án React/Node.js và hành trình vượt thử thách. 
🚀 Subscribe YouTube • 📖 Đọc blog • 💻 Xem dự án
```

**OG Tags**:
```html
<meta property="og:title" content="Tuấn Anh - Câu chuyện dev tự học từ thất bại đến thành công" />
<meta property="og:description" content="Hành trình từ 'hàng tồn kho' thành Full Stack Developer. Chia sẻ thật về học lập trình, dự án cá nhân và bài học từ thực tế." />
<meta property="og:image" content="https://tuananh.io.vn/images/hero/portrait.jpg" />
<meta property="og:url" content="https://tuananh.io.vn" />
<meta property="og:type" content="website" />
```

### 🔍 Từ khóa chính/phụ
**Primary keywords**:
- "full stack developer vietnam"
- "tự học lập trình" 
- "react developer nghệ an"
- "dev tự học thành công"

**Secondary keywords**:
- "học javascript từ đầu"
- "câu chuyện lập trình viên"
- "developer freelance vinh"
- "dạy lập trình miễn phí"
- "ai prompt generator"

### 📊 Cấu trúc Heading đề xuất
```
H1: Tuấn Anh - Developer tự học từ thất bại đến thành công (Hero)
H2: Hành trình từ "hàng tồn kho" đến Full Stack Dev (Timeline)  
H2: Dự án cá nhân - Code để giải quyết vấn đề thực tế (Projects)
H2: Câu chuyện và kinh nghiệm lập trình (Blog/Stories)
H2: Kết nối cùng tôi (Social Hub)
H3: Roadmap học tập chi tiết (Skills)
H3: Playground code thực hành (Demos)
```

---

## 8. Triển khai kỹ thuật

### 🔍 Phân tích stack hiện tại
**Framework**: React 19 + Vite + Tailwind CSS
**Structure**: Single Page Application (SPA)
**Components**: Modular components trong `src/components/`
**Data**: Centralized trong `src/data/projects.js`
**Styling**: Tailwind với custom theme trong `tailwind.config.js`

### 🛣️ 2 nhánh triển khai

#### **Approach A: Giữ nguyên SPA, thêm sections** (Recommended)

**Files cần chỉnh**:
```
src/App.jsx - Thêm 15 components mới
src/components/ - Tạo 15 components mới  
src/data/content.js - Tạo data file mới cho content
src/data/projects.js - Cập nhật personal info
public/images/ - Thêm asset structure
```

**Component structure**:
```jsx
// src/App.jsx
function App() {
  return (
    <div className="cosmic-bg min-h-screen relative overflow-hidden">
      <StarField />
      <Header />
      <NewHero />           {/* Updated với content mới */}
      <Timeline />          {/* New component */}
      <PassionsGrid />      {/* New component */}  
      <Projects />          {/* Updated với copy mới */}
      <BlogPreview />       {/* New component */}
      <IntroVideo />        {/* New component */}
      <SocialHub />         {/* New component */}
      <LifeGallery />       {/* New component */}
      <InspirationalQuote />{/* New component */}
      <NewsletterSignup />  {/* New component */}
      <SkillTree />         {/* New component */}
      <CodePlayground />    {/* New component */}
      <CommunityWall />     {/* New component */}
      <BehindScenes />      {/* New component */}
      <FutureRoadmap />     {/* New component */}
      <Footer />            {/* Updated với social links */}
    </div>
  )
}
```

#### **Approach B: Multi-page với React Router** (Future expansion)

**Setup**:
```bash
npm install react-router-dom
```

**Structure**:
```
src/
├── pages/
│   ├── Home.jsx
│   ├── Projects.jsx  
│   ├── Stories.jsx
│   └── Contact.jsx
├── components/
│   ├── shared/
│   └── sections/
└── App.jsx - Router setup
```

### 📝 File paths & snippets

#### Tạo data file mới
**File**: `src/data/content.js`
```javascript
export const personalStory = {
  tagline: "Từ thất bại đến code - Câu chuyện một dev hàng tồn kho",
  subtitle: "Từng là 'học sinh cá tép', thất nghiệp nhiều lần, giờ là Full Stack Developer...",
  
  timeline: [
    {
      year: "2015",
      title: "Học sinh cá tép", 
      description: "Toán 3 điểm, bị gọi là 'hàng tồn kho'",
      icon: "🎓"
    },
    // ... more timeline items
  ],
  
  passions: [
    {
      title: "Gaming",
      icon: "🎮", 
      description: "AOE3 là game đầu tiên dạy tôi về logic"
    },
    // ... more passions
  ],
  
  quotes: [
    "Thất bại chỉ là feedback. Bỏ cuộc mới thực sự là thất bại.",
    // ... more quotes  
  ],
  
  socialLinks: {
    youtube: "[link-youtube]",
    facebook: "[link-facebook]", 
    linkedin: "[link-linkedin]",
    github: "[link-github]",
    email: "contact@tuananh.io.vn"
  }
};

export const blogPosts = [
  {
    title: "Xin chào, tôi là dev hàng tồn kho",
    excerpt: "Câu chuyện tự học lập trình từ con số 0...",
    url: "https://tuananhcanhve.blogspot.com/2025/03/xin-chao-toi-la-dev-hang-ton-kho-cua.html",
    date: "2025-03"
  },
  // ... more posts
];
```

#### Component mẫu - Timeline
**File**: `src/components/Timeline.jsx`
```jsx
import { personalStory } from '../data/content';

export default function Timeline() {
  return (
    <section id="timeline" className="py-20 bg-gradient-to-b from-purple-900/10 to-transparent">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-display text-center mb-12 text-white">
          ⏰ Hành trình của tôi
        </h2>
        
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-purple-400 opacity-30"></div>
          
          {personalStory.timeline.map((item, index) => (
            <div key={index} className="relative flex items-start mb-8">
              {/* Icon */}
              <div className="flex-shrink-0 w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center text-2xl border-4 border-purple-400">
                {item.icon}
              </div>
              
              {/* Content */}
              <div className="ml-6 bg-white/5 backdrop-blur rounded-lg p-6 border border-purple-400/20">
                <div className="text-purple-300 text-sm font-medium">{item.year}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-300">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-8 py-3 rounded-full hover:from-purple-700 hover:to-purple-900 transition-all duration-300">
            Đọc câu chuyện đầy đủ →
          </button>
        </div>
      </div>
    </section>
  );
}
```

---

## 9. Đề xuất thay đổi mã (Diff/Patch)

### 🔄 Patch 1: Update Hero Section

**File**: `src/components/Hero.jsx`
```diff
- export default function Hero() {
+ export default function NewHero() {
  return (
-   <section className="relative min-h-screen flex items-center justify-center">
+   <section id="hero" className="relative min-h-screen flex items-center justify-center">
      <div className="max-w-4xl mx-auto text-center px-4">
-       <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
-         Full Stack Developer
-       </h1>
+       <div className="mb-8">
+         <img src="/images/hero/portrait.jpg" alt="Tuấn Anh" 
+              className="w-32 h-32 rounded-full mx-auto border-4 border-purple-400 shadow-xl" />
+       </div>
+       
+       <h1 className="text-2xl md:text-3xl text-purple-300 mb-4">
+         👋 Xin chào, tôi là Tuấn Anh  
+       </h1>
+       
+       <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
+         Từ thất bại đến code
+       </h2>
+       
        <p className="text-xl text-gray-300 mb-8">
-         Passionate about creating innovative web solutions
+         Từng là "học sinh cá tép", thất nghiệp nhiều lần, giờ là Full Stack Developer ở Vinh, Nghệ An.<br/>
+         Tôi tin rằng không ai là "hàng tồn kho" - chỉ cần đủ "lì đòn" và không bỏ cuộc.
        </p>
        
-       <button className="bg-gradient-to-r from-purple-600 to-purple-800...">
-         View My Work
-       </button>
+       <div className="flex flex-col sm:flex-row gap-4 justify-center">
+         <button className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-8 py-3 rounded-full hover:from-purple-700 hover:to-purple-900 transition-all duration-300">
+           Đọc câu chuyện
+         </button>
+         <button className="border-2 border-purple-400 text-purple-300 px-8 py-3 rounded-full hover:bg-purple-400 hover:text-white transition-all duration-300">
+           Xem dự án  
+         </button>
+       </div>
      </div>
    </section>
  );
}
```

### 🔄 Patch 2: Add Social Hub to Header

**File**: `src/components/Header.jsx`  
```diff
export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur border-b border-purple-400/20">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-xl font-display font-bold text-white">
          Tuấn Anh
        </div>
        
+       {/* Social Icons */}
+       <div className="hidden md:flex items-center space-x-4">
+         <a href="[link-youtube]" className="text-gray-300 hover:text-red-400 transition-colors">
+           <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
+             <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 20.455 12 20.455 12 20.455s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
+           </svg>
+         </a>
+         <a href="[link-facebook]" className="text-gray-300 hover:text-blue-400 transition-colors">
+           <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
+             <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
+           </svg>
+         </a>
+         <a href="[link-github]" className="text-gray-300 hover:text-white transition-colors">
+           <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
+             <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
+           </svg>
+         </a>
+       </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#home" className="text-gray-300 hover:text-white transition-colors">Home</a>
-         <a href="#about" className="text-gray-300 hover:text-white transition-colors">About</a>  
+         <a href="#timeline" className="text-gray-300 hover:text-white transition-colors">Câu chuyện</a>
          <a href="#projects" className="text-gray-300 hover:text-white transition-colors">Projects</a>
+         <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a>
        </nav>
      </div>
    </header>
  );
}
```

### 🔄 Patch 3: Update Projects với content mới

**File**: `src/data/projects.js`
```diff
export const projects = [
  {
    id: 1,
    name: "AI Prompt Generator",
    url: "https://prompt.tuananh.io.vn",
-   description: "Công cụ tạo prompt mô tả hình ảnh sử dụng AI Google Gemini với nhiều phong cách nghệ thuật",
+   description: "Làm để giúp bạn bè tạo prompt cho AI art. Dùng Google Gemini API, hoàn toàn miễn phí. Thực tế là tôi cũng mới tập tành AI nên làm thử.",
    tech: ["React", "Google Gemini API", "Tailwind CSS", "JavaScript"],
-   image: "/images/prompt-generator.jpg",
+   image: "/images/projects/ai-prompt.jpg",
-   github: "https://github.com/username/prompt-generator",
+   github: "[link-github]/prompt-generator",
    featured: true,
    category: "AI Tools",
    year: "2024"
  },
  {
    id: 2,
-   name: "Portfolio Website",
+   name: "Website cá nhân này", 
    url: "#",
-   description: "Website portfolio cá nhân với thiết kế space theme, showcase các dự án và kỹ năng",
+   description: "Website này đây! Từ template cosmic chuyển thành câu chuyện cá nhân. Tự design và code từ đầu.",
    tech: ["React", "Vite", "Tailwind CSS", "JavaScript"],
-   image: "/images/portfolio.jpg",
+   image: "/images/projects/portfolio.jpg",
-   github: "https://github.com/username/portfolio",
+   github: "[link-github]/home",
    featured: true,
    category: "Web Development", 
    year: "2024"
  },
```

### 🔄 Commit Messages đề xuất
```
feat: add personal story hero section with new copy and layout

feat: implement timeline component for journey showcase  

feat: add social hub integration in header and dedicated section

feat: update projects data with authentic descriptions and context

feat: create 15 personal sections for story-driven homepage

chore: add image assets structure for personal content

docs: update content strategy and copywriting for authentic voice
```

---

## 10. Tiến độ thực tế & Lộ trình xuất bản

### 🎯 **TÌnH TRẠNG HIỆN TẠI - 26/08/2025**

#### ✅ **ĐÃ HOÀN THÀNH:**

**📋 Phân tích & Kế hoạch**
- [x] Nghiên cứu website hiện tại (React + Vite + Tailwind)
- [x] Phân tích câu chuyện cá nhân từ blog Blogspot  
- [x] Tạo file kế hoạch chi tiết (1060+ dòng)
- [x] Wireframe 15 sections với nội dung tiếng Việt
- [x] Technical implementation plan với code snippets
- [x] SEO strategy và meta tags
- [x] Asset checklist với kích thước ảnh cụ thể

**🏗️ Cấu trúc dự án**
- [x] Tạo thư mục docs/ với kế hoạch hoàn chỉnh
- [x] Setup cấu trúc components (25 files)
- [x] Chuẩn bị structure cho /public/images/

**🎨 Components đã tạo sẵn**
- [x] Timeline.jsx (✅ có sẵn)
- [x] PassionsGrid.jsx (✅ có sẵn)  
- [x] SocialHub.jsx (✅ có sẵn)
- [x] BlogPreview.jsx (✅ có sẵn)
- [x] IntroVideo.jsx (✅ có sẵn)
- [x] LifeGallery.jsx (✅ có sẵn)
- [x] InspirationalQuote.jsx (✅ có sẵn)
- [x] NewsletterSignup.jsx (✅ có sẵn)
- [x] Hero.jsx (✅ cần cập nhật nội dung)
- [x] Projects.jsx (✅ cần cập nhật nội dung)

#### 🚧 **ĐANG CHỜ THỰC HIỆN:**

### 🚦 Thứ tự ưu tiên

#### **P0 - Core Identity Implementation (Tuần này)**
- [ ] Cập nhật Hero.jsx với personal story
- [ ] Cập nhật Projects.jsx với context thật
- [ ] Tạo src/data/content.js với personal data
- [ ] Cập nhật App.jsx với 15 sections layout
- [ ] Setup /public/images/ structure

#### **P1 - Content & Engagement (Tuần sau)** 
- [ ] Chụp ảnh portrait cho Hero
- [ ] Screenshot AI Prompt Generator project
- [ ] Update social media links (thay placeholder)
- [ ] Tạo intro video YouTube (5 phút)
- [ ] Setup workspace photos cho Gallery

#### **P2 - Advanced Features (Tuần 3-4)**
- [ ] Tạo components còn lại (Skills, Community, etc.)
- [ ] SEO optimization với meta tags
- [ ] Google Analytics setup
- [ ] Newsletter service integration
- [ ] Mobile responsive testing

### 📊 Đo lường & Analytics

#### **Setup tracking**
```javascript
// Google Analytics 4 setup
gtag('config', 'GA_MEASUREMENT_ID', {
  custom_map: {
    'custom_parameter_1': 'hero_cta_click',
    'custom_parameter_2': 'social_platform_click',
    'custom_parameter_3': 'newsletter_signup'
  }
});

// Track custom events
function trackSocialClick(platform) {
  gtag('event', 'social_click', {
    'platform': platform,
    'section': 'social_hub'
  });
}
```

#### **Mục tiêu đo lường**
1. **Engagement metrics**:
   - Time on page > 2 minutes
   - Scroll depth > 70%
   - Social clicks > 5%

2. **Conversion goals**:
   - YouTube subscriber rate: 2-3% visitors  
   - Newsletter signup: 1-2% visitors
   - Blog clickthrough: 10-15%

3. **Traffic sources**:
   - Direct traffic (thương hiệu cá nhân)
   - Social referral (Facebook, LinkedIn)
   - Search organic (SEO keywords)

#### **A/B Test opportunities**
- Hero CTA: "Đọc câu chuyện" vs "Xem video"
- Social Hub position: Header vs dedicated section
- Newsletter offer: "Tips hàng tuần" vs "Roadmap miễn phí"

---

## 11. To-do Checklist cho bạn

## 12. Action Items & Next Steps

### 🎯 **CẦN LÀM NGAY (Priority 0)**

**Code Implementation:**
- [ ] **Tạo src/data/content.js** - personal story data
- [ ] **Update Hero.jsx** - personal story thay vì cosmic portfolio
- [ ] **Update Projects.jsx** - context thật cho AI Prompt Generator  
- [ ] **Update App.jsx** - integrate 15 sections layout
- [ ] **Test responsive** - đảm bảo mobile-friendly

**Content Ready:**
- [x] **Story arc** - timeline từ 2015-2024 đã có trong docs
- [x] **Wireframe 15 sections** - đã design chi tiết 
- [x] **Copy tiếng Việt** - taglines, descriptions đã sẵn
- [x] **Technical specs** - code snippets đã chuẩn bị

### 📸 **Assets cần có (Priority 1)**
- [ ] **Portrait 800x800px** cho Hero section
- [ ] **Screenshot AI Prompt Generator** đang chạy
- [ ] **Workspace photo** - setup làm việc hiện tại
- [ ] **Social media graphics** cho YouTube, Facebook thumbnails

### 🔗 **Links cần update**  
- [ ] **YouTube**: `[link-youtube]` → URL thật
- [ ] **Facebook**: `[link-facebook]` → URL thật  
- [ ] **LinkedIn**: `[link-linkedin]` → URL thật
- [ ] **GitHub**: `[link-github]` → username thật
- [ ] **Email**: confirm `contact@tuananh.io.vn` working

### 🎬 **Video cần tạo**
- [ ] **Intro video 3-5 phút** - tự giới thiệu, kể tóm tắt journey
- [ ] **Thumbnail YouTube** - thiết kế eye-catching 

### 📝 **Content cần duyệt/hoàn thiện**
- [ ] **Tagline cuối cùng** - chọn 1 trong 3 phương án
- [ ] **Timeline milestones** - bổ sung chi tiết năm/sự kiện  
- [ ] **Project descriptions** - viết thêm context cho các dự án khác
- [ ] **Blog post previews** - liệt kê 5 bài muốn highlight

### ⚙️ **Technical setup**
- [ ] **Domain setup** - confirm tuananh.io.vn pointing  
- [ ] **Google Analytics** - tạo property mới cho tracking
- [ ] **Newsletter service** - setup Mailchimp/ConvertKit
- [ ] **Social media accounts** - tạo business accounts nếu chưa có

### 🚀 **Launch preparation** 
- [ ] **Beta testers** - 3-5 người review trước launch
- [ ] **Social media posts** - chuẩn bị announcement posts
- [ ] **Blog post launch** - viết bài giới thiệu website mới
- [ ] **Community sharing** - plan chia sẻ trong các groups dev Việt

---

---

## 13. Tóm tắt Progress & Ready to Code

### ✅ **HOÀN THÀNH 100%:**
- **Kế hoạch tổng thể** (1060+ lines) 
- **15 sections wireframe** với content tiếng Việt
- **Component analysis** - 10/15 components đã có sẵn
- **Technical specs** - React + Vite + Tailwind implementation ready
- **Content strategy** - personal story, taglines, copy đã sẵn sàng
- **SEO framework** - meta tags, keywords, heading structure

### 🚀 **SẴN SÀNG IMPLEMENTATION:**
- **Code structure** đã setup
- **Design system** cosmic theme với personal touch
- **Data structure** cho personal content đã thiết kế
- **Social integration** strategy hoàn chỉnh

### 📋 **CẦN ACTION NGAY:**
1. **Implement src/data/content.js** (có code mẫu line 695-743)
2. **Update Hero.jsx** (có patch diff line 797-841) 
3. **Update Projects.jsx** (có patch diff line 889-923)
4. **Integrate App.jsx** (có structure line 644-669)
5. **Chụp portrait photo** 800x800px

**🎯 Timeline**: P0 implementation có thể hoàn thành trong 1-2 ngày code

**💡 Success metrics**: 500+ visitors tháng đầu, 50+ YouTube subscribers, 20+ newsletter signups

**📞 Ready for development**: Tất cả planning phase hoàn thành. Chỉ cần implement theo specs đã chuẩn bị!

---

*Document cập nhật 26/08/2025 - Planning phase hoàn thành, ready for implementation.*