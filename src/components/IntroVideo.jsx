export default function IntroVideo() {
  return (
    <section id="video" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            🎬 Video giới thiệu
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Nghe chính tôi kể về những thất bại, bài học và định hướng tương lai trong 5 phút.
          </p>
        </div>

        {/* Video Container */}
        <div className="relative bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm rounded-2xl p-8 border border-purple-400/20 shadow-2xl">
          {/* Video Placeholder */}
          <div className="relative aspect-video bg-gray-900/50 rounded-xl overflow-hidden border border-purple-400/30">
            {/* Placeholder Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
              <div className="mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center shadow-2xl mb-4">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
              
              <h3 className="text-2xl font-display font-semibold text-white mb-4">
                "5 phút hiểu về hành trình dev tự học"
              </h3>
              
              <p className="text-gray-300 max-w-md mx-auto mb-6">
                Video sắp ra mắt! Tôi đang chuẩn bị một video chân thật về câu chuyện từ thất bại đến thành công.
              </p>

              {/* Coming Soon Badge */}
              <div className="bg-gradient-to-r from-yellow-600 to-orange-600 text-white px-6 py-2 rounded-full text-sm font-medium animate-pulse">
                🎥 Coming Soon
              </div>
            </div>

            {/* Play Button Overlay */}
            <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-not-allowed">
              <div className="w-20 h-20 bg-red-600/80 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Video Description */}
          <div className="mt-8 text-center">
            <h4 className="text-xl font-display font-semibold text-white mb-4">
              Nội dung video sẽ bao gồm:
            </h4>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white/5 rounded-lg p-6">
                <div className="text-2xl mb-3">📚</div>
                <h5 className="font-semibold text-white mb-2">Hành trình tự học</h5>
                <p className="text-gray-300 text-sm">Từ YouTube University đến job đầu tiên</p>
              </div>
              
              <div className="bg-white/5 rounded-lg p-6">
                <div className="text-2xl mb-3">💡</div>
                <h5 className="font-semibold text-white mb-2">Bài học thực tế</h5>
                <p className="text-gray-300 text-sm">Những sai lầm và cách khắc phục</p>
              </div>
              
              <div className="bg-white/5 rounded-lg p-6">
                <div className="text-2xl mb-3">🎯</div>
                <h5 className="font-semibold text-white mb-2">Tips cho newbie</h5>
                <p className="text-gray-300 text-sm">Lời khuyên thực tế cho người mới bắt đầu</p>
              </div>
              
              <div className="bg-white/5 rounded-lg p-6">
                <div className="text-2xl mb-3">🚀</div>
                <h5 className="font-semibold text-white mb-2">Kế hoạch tương lai</h5>
                <p className="text-gray-300 text-sm">Định hướng phát triển và dự án mới</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center bg-gradient-to-r from-red-900/30 to-orange-900/30 backdrop-blur-sm rounded-xl p-8 border border-red-400/20">
          <h3 className="text-2xl font-display font-semibold text-white mb-4">
            📺 Đừng bỏ lỡ video ra mắt
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Subscribe YouTube channel để nhận thông báo khi video được phát hành. 
            Tôi cũng sẽ livestream Q&A sau khi video ra mắt.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://www.youtube.com/@anhnstvlog_studywhithme941"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-3 rounded-full hover:from-red-700 hover:to-red-800 transition-all duration-300 shadow-lg flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 20.455 12 20.455 12 20.455s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              Subscribe YouTube
            </a>
            <a 
              href="#newsletter"
              className="border-2 border-red-400 text-red-300 px-8 py-3 rounded-full hover:bg-red-400 hover:text-white transition-all duration-300"
            >
              📧 Nhận thông báo qua email
            </a>
          </div>

          {/* Progress indicator */}
          <div className="mt-8">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-sm text-gray-400">Tiến độ sản xuất:</span>
              <span className="text-sm font-medium text-yellow-400">70%</span>
            </div>
            <div className="w-full max-w-md mx-auto bg-gray-800 rounded-full h-2">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full" style={{ width: '70%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}