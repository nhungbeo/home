import { blogPosts } from '../data/content';

export default function BlogPreview() {
  return (
    <section id="blog" className="py-20 bg-gradient-to-b from-transparent to-purple-900/10 relative">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            📖 Câu chuyện & kinh nghiệm
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Những bài viết chia sẻ thật về hành trình lập trình, thất bại và bài học từ thực tế.
            Không academic, không màu mè - chỉ có kinh nghiệm thật.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article 
              key={index}
              className="group bg-white/5 backdrop-blur-sm rounded-xl border border-purple-400/20 hover:bg-white/10 hover:border-purple-400/40 transition-all duration-300 overflow-hidden"
            >
              {/* Header */}
              <div className="p-6 border-b border-purple-400/10">
                <div className="flex items-center justify-between text-sm text-gray-400 mb-3">
                  <span className="bg-purple-600/20 text-purple-300 px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span>{post.date}</span>
                </div>
                
                <h3 className="text-xl font-display font-semibold text-white mb-3 group-hover:text-purple-300 transition-colors duration-300 line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-gray-300 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              {/* Footer */}
              <div className="p-6 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">
                    ⏱️ {post.readTime}
                  </span>
                  <a 
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-300 hover:text-white font-medium text-sm group-hover:text-purple-200 transition-colors duration-300 flex items-center gap-2"
                  >
                    Đọc tiếp
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gradient-to-r from-purple-900/30 to-blue-900/30 backdrop-blur-sm rounded-xl p-8 border border-purple-400/20">
          <h3 className="text-2xl font-display font-semibold text-white mb-4">
            📝 Đọc thêm trên Blog của tôi
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Tôi viết blog thường xuyên về lập trình, chia sẻ kinh nghiệm thực tế và những bài học từ dự án. 
            Tất cả đều miễn phí và dễ hiểu cho mọi level.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://tuananhcanhve.blogspot.com"
              target="_blank"
              rel="noopener noreferrer" 
              className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-3 rounded-full hover:from-orange-700 hover:to-red-700 transition-all duration-300 shadow-lg flex items-center justify-center gap-2"
            >
              <span>📚 Xem tất cả bài viết</span>
            </a>
            <a 
              href="#newsletter" 
              className="border-2 border-purple-400 text-purple-300 px-8 py-3 rounded-full hover:bg-purple-400 hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
            >
              <span>📧 Đăng ký nhận bài mới</span>
            </a>
          </div>

          {/* Blog Stats */}
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div className="bg-white/5 rounded-lg p-4">
              <div className="text-2xl font-bold text-purple-300">20+</div>
              <div className="text-sm text-gray-400">Bài viết</div>
            </div>
            <div className="bg-white/5 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-300">5K+</div>
              <div className="text-sm text-gray-400">Lượt đọc</div>
            </div>
            <div className="bg-white/5 rounded-lg p-4">
              <div className="text-2xl font-bold text-green-300">100%</div>
              <div className="text-sm text-gray-400">Miễn phí</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}