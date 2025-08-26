import { personalStory } from '../data/content';

export default function PassionsGrid() {
  return (
    <section id="passions" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            ❤️ Đam mê & sở thích
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Những thứ tôi yêu thích và định hình nên con người tôi ngày hôm nay
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {personalStory.passions.map((passion, index) => (
            <div 
              key={index}
              className="group relative bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-purple-400/20 hover:bg-white/10 hover:border-purple-400/40 transition-all duration-500 hover:transform hover:scale-105"
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${passion.color} opacity-5 rounded-xl group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className="text-6xl mb-6 text-center transform group-hover:scale-110 transition-transform duration-300">
                  {passion.icon}
                </div>
                
                {/* Title */}
                <h3 className="text-2xl font-display font-semibold text-white mb-4 text-center">
                  {passion.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-300 leading-relaxed text-center">
                  {passion.description}
                </p>
              </div>

              {/* Hover effect border */}
              <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${passion.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10`}></div>
            </div>
          ))}
        </div>

        {/* Bottom section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 backdrop-blur-sm rounded-xl p-8 border border-purple-400/20">
            <h3 className="text-xl font-display font-semibold text-white mb-3">
              💭 "Passion fuels purpose"
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto mb-6">
              Tôi tin rằng để làm tốt một việc gì đó, bạn phải thực sự yêu thích nó. 
              Đam mê không chỉ giúp vượt qua khó khăn mà còn tạo động lực để không ngừng cải thiện.
            </p>
            <a 
              href="#projects" 
              className="inline-flex items-center gap-2 text-purple-300 hover:text-white transition-colors duration-300"
            >
              <span>Xem những dự án được tạo ra từ đam mê</span>
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}