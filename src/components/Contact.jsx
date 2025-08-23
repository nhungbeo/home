import { useState } from 'react'
import { personalInfo } from '../data/projects'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      
      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus(''), 3000)
    }, 2000)
  }

  const contactMethods = [
    { 
      icon: '📧', 
      title: 'Email', 
      value: personalInfo.email.replace('mailto:', ''),
      link: personalInfo.email,
      description: 'Gửi email cho tôi bất cứ lúc nào'
    },
    { 
      icon: '💬', 
      title: 'LinkedIn', 
      value: 'Connect on LinkedIn',
      link: personalInfo.social.linkedin,
      description: 'Kết nối và chat trên LinkedIn'
    },
    { 
      icon: '📱', 
      title: 'GitHub', 
      value: 'View My Code',
      link: personalInfo.social.github,
      description: 'Xem các dự án trên GitHub'
    },
    { 
      icon: '🌐', 
      title: 'Website', 
      value: 'tuananh.io.vn',
      link: personalInfo.social.website,
      description: 'Trang web cá nhân của tôi'
    }
  ]

  const workProcess = [
    {
      step: '01',
      title: 'Discovery',
      description: 'Tìm hiểu yêu cầu và mục tiêu của dự án',
      icon: '🔍'
    },
    {
      step: '02', 
      title: 'Planning',
      description: 'Lên kế hoạch chi tiết và timeline thực hiện',
      icon: '📋'
    },
    {
      step: '03',
      title: 'Development',
      description: 'Phát triển sản phẩm với chất lượng cao',
      icon: '⚡'
    },
    {
      step: '04',
      title: 'Delivery',
      description: 'Bàn giao và hỗ trợ sau khi hoàn thành',
      icon: '🚀'
    }
  ]

  return (
    <section id="contact" className="relative z-10 py-32">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center space-y-6 mb-16">
          <div className="space-y-3">
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-white">
              Liên hệ với tôi
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full mx-auto"></div>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Bạn có ý tưởng dự án thú vị? Hãy cùng tôi biến nó thành hiện thực! 
            Tôi luôn sẵn sàng thảo luận về các cơ hội hợp tác mới.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          {/* Left Column - Contact Form */}
          <div className="space-y-8">
            <div className="gradient-card rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-white mb-6">
                Gửi tin nhắn
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      Họ tên *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-gray-700/50 border border-gray-600/50 text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300"
                      placeholder="Nguyễn Văn A"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-gray-700/50 border border-gray-600/50 text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    Chủ đề
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-700/50 border border-gray-600/50 text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300"
                    placeholder="Hợp tác dự án"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    Tin nhắn *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-gray-700/50 border border-gray-600/50 text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300 resize-none"
                    placeholder="Mô tả chi tiết về dự án hoặc câu hỏi của bạn..."
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full px-8 py-4 rounded-lg font-semibold text-white transition-all duration-300 ${
                    isSubmitting 
                      ? 'bg-gray-600 cursor-not-allowed' 
                      : submitStatus === 'success'
                      ? 'bg-green-500 hover:bg-green-600'
                      : 'glow-button'
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Đang gửi...</span>
                    </div>
                  ) : submitStatus === 'success' ? (
                    <div className="flex items-center justify-center space-x-2">
                      <span>✅</span>
                      <span>Đã gửi thành công!</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      <span>Gửi tin nhắn</span>
                    </div>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column - Contact Info & Work Process */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <div className="gradient-card rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-white mb-6">
                Thông tin liên hệ
              </h3>
              
              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <a
                    key={index}
                    href={method.link}
                    target={method.link.startsWith('mailto:') ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    className="group flex items-center space-x-4 p-4 bg-gray-700/20 rounded-xl hover:bg-purple-500/20 transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center text-2xl">
                      {method.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-white group-hover:text-purple-300 transition-colors">
                        {method.title}
                      </div>
                      <div className="text-sm text-gray-400">{method.description}</div>
                      <div className="text-purple-400 text-sm">{method.value}</div>
                    </div>
                    <svg 
                      className="w-5 h-5 text-gray-400 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Work Process */}
            <div className="gradient-card rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-white mb-6">
                Quy trình làm việc
              </h3>
              
              <div className="space-y-6">
                {workProcess.map((process, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">
                      {process.step}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="text-white font-semibold">{process.title}</h4>
                        <span className="text-xl">{process.icon}</span>
                      </div>
                      <p className="text-gray-400 text-sm">{process.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Availability Status */}
            <div className="gradient-card rounded-2xl p-8 backdrop-blur-sm text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl">
                ✅
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">
                Available for New Projects
              </h4>
              <p className="text-gray-300 mb-6">
                Hiện tại tôi đang mở cho các dự án mới. 
                Thời gian phản hồi thường trong vòng 24 giờ.
              </p>
              <div className="flex items-center justify-center space-x-2 text-green-400">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Online now</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact