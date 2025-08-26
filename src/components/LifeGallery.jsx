export default function LifeGallery() {
  const galleryImages = [
    {
      src: "/images/gallery/workspace.jpg",
      alt: "Góc làm việc tại nhà",
      title: "Workspace Setup",
      description: "Góc làm việc tại nhà - nơi tôi code mỗi ngày"
    },
    {
      src: "/images/gallery/teaching.jpg", 
      alt: "Dạy học cuối tuần",
      title: "Teaching",
      description: "Dạy lập trình miễn phí cho các bạn trẻ"
    },
    {
      src: "/images/gallery/gaming.jpg",
      alt: "Setup gaming AOE3", 
      title: "Gaming Corner",
      description: "Thư giãn với AOE3 - game đầu tiên dạy tôi về logic"
    },
    {
      src: "/images/gallery/coffee-code.jpg",
      alt: "Code tại café",
      title: "Cafe Coding",
      description: "Đổi không gian làm việc ở các quán cà phê Vinh"
    },
    {
      src: "/images/gallery/books.jpg",
      alt: "Góc đọc sách tech",
      title: "Tech Books",
      description: "Bộ sưu tập sách lập trình và công nghệ"
    },
    {
      src: "/images/gallery/portrait-casual.jpg",
      alt: "Ảnh cá nhân tự nhiên",
      title: "Casual Portrait", 
      description: "Khoảnh khắc bình thường trong cuộc sống"
    }
  ];

  const handleImageError = (e) => {
    // Fallback to placeholder when image fails to load
    e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%236366f1'/%3E%3Ctext x='200' y='150' font-family='Arial' font-size='16' fill='white' text-anchor='middle'%3E📷 ${e.target.alt}%3C/text%3E%3C/svg%3E`;
  };

  return (
    <section id="gallery" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            📷 Ảnh đời thường
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Góc nhìn đời thường của một dev ở Vinh. Cuộc sống không chỉ có code, 
            mà còn có những khoảnh khắc đơn giản và ý nghĩa.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className={`group bg-white/5 backdrop-blur-sm rounded-xl overflow-hidden border border-purple-400/20 hover:border-purple-400/40 transition-all duration-500 hover:transform hover:scale-[1.02] ${
                index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
              } ${
                index === 3 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="relative overflow-hidden aspect-square lg:aspect-auto lg:h-full">
                <img 
                  src={image.src}
                  alt={image.alt}
                  onError={handleImageError}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-display font-semibold text-white mb-2">
                      {image.title}
                    </h3>
                    <p className="text-gray-300 text-sm">
                      {image.description}
                    </p>
                  </div>
                </div>

                {/* Hover Icon */}
                <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery Stats */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 text-center border border-purple-400/20">
            <div className="text-3xl font-bold text-purple-300 mb-2">📸</div>
            <div className="text-xl font-semibold text-white">Authentic</div>
            <div className="text-sm text-gray-400">Ảnh thật, không filter</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 text-center border border-purple-400/20">
            <div className="text-3xl font-bold text-blue-300 mb-2">🏠</div>
            <div className="text-xl font-semibold text-white">Local Life</div>
            <div className="text-sm text-gray-400">Cuộc sống ở Vinh, Nghệ An</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 text-center border border-purple-400/20">
            <div className="text-3xl font-bold text-green-300 mb-2">💻</div>
            <div className="text-xl font-semibold text-white">Work-Life</div>
            <div className="text-sm text-gray-400">Cân bằng code và đời sống</div>
          </div>
        </div>

        {/* Behind the Photos */}
        <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 backdrop-blur-sm rounded-xl p-8 border border-purple-400/20">
          <h3 className="text-2xl font-display font-semibold text-white mb-6 text-center">
            🎨 Triết lý ảnh của tôi
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-white mb-3">📷 Authentic over Perfect</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                Tôi không chụp ảnh để "flexing" hay tạo impression. Mỗi tấm ảnh đều có câu chuyện thật, 
                phản ánh đúng cuộc sống của một dev ở vùng quê.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-3">🏠 Local Pride</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                Vinh có thể không phải Hà Nội hay Sài Gòn, nhưng đây là nơi tôi trưởng thành và làm việc. 
                Tech không chỉ có ở thành phố lớn.
              </p>
            </div>
          </div>

          <div className="mt-6 text-center">
            <a 
              href="#social"
              className="inline-flex items-center gap-2 text-purple-300 hover:text-white transition-colors duration-300"
            >
              <span>Theo dõi thêm ảnh đời thường trên social media</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}