import { personalStory } from '../data/content';
import { useState } from 'react';

export default function NewsletterSignup() {
  const { newsletter } = personalStory;
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    
    // Simulate API call - in real implementation, connect to newsletter service
    setTimeout(() => {
      setIsSubscribed(true);
      setIsLoading(false);
      setEmail('');
    }, 1000);
  };

  if (isSubscribed) {
    return (
      <section id="newsletter" className="py-20 relative">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 backdrop-blur-sm rounded-xl p-12 border border-green-400/30">
            <div className="text-6xl mb-6">🎉</div>
            <h3 className="text-2xl font-display font-semibold text-white mb-4">
              Cảm ơn bạn đã đăng ký!
            </h3>
            <p className="text-gray-300 mb-6">
              Email xác nhận đã được gửi đến hộp thư của bạn. 
              Bạn sẽ nhận được tips lập trình và câu chuyện mới nhất từ tôi.
            </p>
            <button 
              onClick={() => setIsSubscribed(false)}
              className="text-green-400 hover:text-green-300 transition-colors duration-300"
            >
              Đăng ký email khác →
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="newsletter" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-blue-900/10"></div>
      
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-purple-400/20 shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              {newsletter.title}
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              {newsletter.description}
            </p>

            {/* Benefits */}
            <div className="grid md:grid-cols-2 gap-4 mb-8 text-left">
              {newsletter.benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3 bg-purple-600/10 rounded-lg p-4">
                  <div className="text-green-400 mt-1">✓</div>
                  <span className="text-gray-300">{benefit.replace('✅ ', '')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={newsletter.placeholder}
                  required
                  className="w-full px-4 py-4 bg-white/10 border border-purple-400/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-purple-900 transition-all duration-300 shadow-lg hover:shadow-purple-500/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    <span>Đang xử lý...</span>
                  </>
                ) : (
                  <>
                    <span>{newsletter.buttonText}</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Disclaimer */}
          <div className="text-center mt-6">
            <p className="text-gray-400 text-sm">
              {newsletter.disclaimer}
            </p>
          </div>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div className="bg-white/5 rounded-lg p-4">
              <div className="text-2xl font-bold text-purple-300">Weekly</div>
              <div className="text-sm text-gray-400">Gửi mỗi tuần</div>
            </div>
            <div className="bg-white/5 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-300">100%</div>
              <div className="text-sm text-gray-400">Miễn phí</div>
            </div>
            <div className="bg-white/5 rounded-lg p-4">
              <div className="text-2xl font-bold text-green-300">0</div>
              <div className="text-sm text-gray-400">Spam</div>
            </div>
          </div>
        </div>

        {/* Additional CTAs */}
        <div className="mt-12 text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#blog"
              className="text-purple-300 hover:text-white transition-colors duration-300 flex items-center justify-center gap-2"
            >
              <span>📖 Hoặc đọc blog miễn phí</span>
            </a>
            <a 
              href="#social"
              className="text-purple-300 hover:text-white transition-colors duration-300 flex items-center justify-center gap-2"
            >
              <span>📺 Follow YouTube channel</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}