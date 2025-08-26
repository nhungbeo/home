import { personalStory } from '../data/content';

export default function InspirationalQuote() {
  // Lấy quote đầu tiên từ data
  const mainQuote = personalStory.quotes[0];

  return (
    <section id="quote" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-blue-900/20"></div>
      <div className="absolute top-1/4 left-0 w-1/3 h-1/3 bg-purple-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-0 w-1/4 h-1/4 bg-blue-600/10 rounded-full blur-2xl"></div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center">
          {/* Quote Icon */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-600/20 to-purple-800/20 rounded-full border border-purple-400/30">
              <svg className="w-10 h-10 text-purple-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
              </svg>
            </div>
          </div>

          {/* Main Quote */}
          <blockquote className="mb-8">
            <p className="text-2xl md:text-3xl lg:text-4xl font-display font-medium text-white leading-relaxed mb-6">
              "{mainQuote.text}"
            </p>
            <footer className="text-lg text-purple-300">
              — {mainQuote.author}
            </footer>
          </blockquote>

          {/* Decorative line */}
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-purple-600 mx-auto mb-8 rounded-full"></div>

          {/* Supporting content */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-purple-400/20 max-w-2xl mx-auto">
            <h3 className="text-xl font-display font-semibold text-white mb-4">
              💭 Tại sao tôi tin vào điều này?
            </h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Sau 10 lần bị từ chối xin việc, tôi nhận ra rằng mỗi "không" đều chứa đựng một bài học quý giá. 
              Thất bại không phải là kết thúc - nó chỉ là dữ liệu để tôi cải thiện bản thân.
            </p>
            
            {/* Key insights */}
            <div className="grid md:grid-cols-3 gap-4 text-center">
              <div className="bg-purple-600/10 rounded-lg p-4">
                <div className="text-2xl mb-2">🎯</div>
                <div className="text-sm text-purple-300 font-medium">Focus on Growth</div>
                <div className="text-xs text-gray-400">Mỗi thất bại là cơ hội học hỏi</div>
              </div>
              <div className="bg-blue-600/10 rounded-lg p-4">
                <div className="text-2xl mb-2">💪</div>
                <div className="text-sm text-blue-300 font-medium">Persistence Pays</div>
                <div className="text-xs text-gray-400">Không bỏ cuộc là chìa khóa</div>
              </div>
              <div className="bg-green-600/10 rounded-lg p-4">
                <div className="text-2xl mb-2">🚀</div>
                <div className="text-sm text-green-300 font-medium">Progress over Perfection</div>
                <div className="text-xs text-gray-400">Tiến bộ mỗi ngày là quan trọng nhất</div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12">
            <a 
              href="#timeline" 
              className="inline-flex items-center gap-2 text-purple-300 hover:text-white transition-colors duration-300 group"
            >
              <span>Đọc thêm về hành trình của tôi</span>
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Floating quote marks */}
      <div className="absolute top-10 left-10 text-6xl text-purple-400/20 font-serif">"</div>
      <div className="absolute bottom-10 right-10 text-6xl text-purple-400/20 font-serif rotate-180">"</div>
    </section>
  );
}