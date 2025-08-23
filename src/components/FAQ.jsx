import { useState } from 'react'

const FAQ = () => {
  const [openItem, setOpenItem] = useState(null)

  const faqs = [
    {
      question: "How does Cline differ from other AI coding assistants?",
      answer: "Cline is unique in its methodical approach: it explores your codebase thoroughly, creates detailed plans, and then executes changes with precision. Unlike other tools that provide quick fixes, Cline understands context and maintains code quality throughout the entire process."
    },
    {
      question: "Is my code data secure and private?",
      answer: "Absolutely. Cline operates with a strict privacy-first approach. Your code never leaves your local environment, and we implement end-to-end encryption for all interactions. Being open source, you can audit our security measures yourself."
    },
    {
      question: "What programming languages does Cline support?",
      answer: "Cline supports over 25 programming languages including Python, JavaScript, TypeScript, Rust, Go, Java, C++, and many more. Our language support is constantly expanding based on community needs."
    },
    {
      question: "How do I install and set up Cline?",
      answer: "Installation is simple! Just install the Cline extension from the VS Code marketplace, configure your API keys if needed, and you're ready to go. Our setup guide walks you through the entire process in under 5 minutes."
    },
    {
      question: "Can I use Cline for commercial projects?",
      answer: "Yes! Cline is open source under the MIT license, which means you can use it freely for both personal and commercial projects. For enterprise features and support, we offer paid plans with additional compliance and security features."
    },
    {
      question: "How does the community contribute to Cline?",
      answer: "Our vibrant community contributes through code contributions, bug reports, feature requests, and documentation improvements. We have regular community calls, hackathons, and a dedicated Discord server for collaboration."
    },
    {
      question: "What makes Cline compliant with enterprise requirements?",
      answer: "Cline meets SOC 2 Type II standards, is GDPR compliant, and offers HIPAA-ready configurations. We undergo regular security audits and maintain detailed compliance documentation for enterprise customers."
    },
    {
      question: "How often is Cline updated?",
      answer: "We release updates regularly with new features, improvements, and bug fixes. Major releases happen monthly, with security patches and critical updates deployed as needed. All updates are backward compatible."
    }
  ]

  const toggleItem = (index) => {
    setOpenItem(openItem === index ? null : index)
  }

  return (
    <section className="relative z-10 py-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6">
            Frequently Asked
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Got questions? We've got answers. Find everything you need to know about Cline.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="gradient-card rounded-2xl backdrop-blur-sm overflow-hidden"
              >
                {/* Question */}
                <button
                  className="w-full text-left p-6 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-inset"
                  onClick={() => toggleItem(index)}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg lg:text-xl font-semibold text-white pr-6">
                      {faq.question}
                    </h3>
                    <div className={`flex-shrink-0 transition-transform duration-300 ${openItem === index ? 'rotate-180' : ''}`}>
                      <svg 
                        className="w-5 h-5 text-purple-400" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M19 9l-7 7-7-7" 
                        />
                      </svg>
                    </div>
                  </div>
                </button>

                {/* Answer */}
                <div 
                  className={`transition-all duration-300 ease-in-out ${
                    openItem === index 
                      ? 'max-h-96 opacity-100' 
                      : 'max-h-0 opacity-0'
                  } overflow-hidden`}
                >
                  <div className="px-6 pb-6 pt-2">
                    <div className="border-t border-purple-500/30 pt-4">
                      <p className="text-gray-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-400 mb-6">Still have questions?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="glow-button px-8 py-4 rounded-lg font-semibold text-white">
              Contact Support
            </button>
            <button className="px-8 py-4 rounded-lg font-semibold text-white border border-purple-500/50 hover:border-purple-400/70 transition-all duration-300">
              Join Community
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ