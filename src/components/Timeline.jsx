import { personalStory } from '../data/content';

export default function Timeline() {
  return (
    <section id="timeline" className="py-20 bg-gradient-to-b from-purple-900/10 to-transparent relative">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            ⏰ Hành trình của tôi
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Từ "hàng tồn kho" đến Full Stack Developer. Mỗi thất bại là một bài học, mỗi bước đi là một tiến bộ.
          </p>
        </div>
        
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-400 via-purple-500 to-purple-600 opacity-60"></div>
          
          {personalStory.timeline.map((item, index) => (
            <div key={index} className="relative flex items-start mb-12 group">
              {/* Icon */}
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center text-2xl border-4 border-purple-400/50 shadow-lg group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              
              {/* Content */}
              <div className="ml-8 bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-purple-400/20 shadow-xl group-hover:bg-white/10 group-hover:border-purple-400/40 transition-all duration-300 flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                  <div className="text-purple-300 text-sm font-medium bg-purple-600/20 px-3 py-1 rounded-full inline-block w-fit">
                    {item.year}
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-white mb-3 font-display">
                  {item.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {/* CTA Section */}
        <div className="text-center mt-16 bg-gradient-to-r from-purple-900/30 to-blue-900/30 backdrop-blur-sm rounded-xl p-8 border border-purple-400/20">
          <h3 className="text-2xl font-display font-semibold text-white mb-4">
            Và hành trình vẫn tiếp tục...
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Mỗi ngày tôi vẫn học thêm điều gì đó mới. Nếu bạn cũng đang trên con đường tương tự, 
            hãy kết nối với tôi để cùng nhau tiến bộ.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#blog" 
              className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-8 py-3 rounded-full hover:from-purple-700 hover:to-purple-900 transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
            >
              Đọc câu chuyện đầy đủ →
            </a>
            <a 
              href="#social" 
              className="border-2 border-purple-400 text-purple-300 px-8 py-3 rounded-full hover:bg-purple-400 hover:text-white transition-all duration-300"
            >
              Kết nối với tôi
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}