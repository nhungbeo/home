import React from 'react';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';

const BlogPost = ({ post, onBack }) => {
  if (!post) return null;

  return (
    <article className="min-h-screen bg-gradient-to-br from-space-dark via-cosmic-purple-900/20 to-space-dark">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <button
          onClick={onBack}
          className="inline-flex items-center text-cosmic-purple-200 hover:text-white 
                     transition-colors mb-8 group"
        >
          <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Quay lại
        </button>

        <header className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium
                             bg-cosmic-purple-500/20 text-cosmic-purple-200 border border-cosmic-purple-500/30">
              {post.category}
            </span>
            <div className="flex items-center text-cosmic-purple-300 text-sm gap-4">
              <div className="flex items-center">
                <Calendar size={14} className="mr-1" />
                {post.date}
              </div>
              <div className="flex items-center">
                <Clock size={14} className="mr-1" />
                {post.readTime}
              </div>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-cosmic-purple-100 mb-4 font-space">
            {post.title}
          </h1>

          <p className="text-xl text-cosmic-purple-200 leading-relaxed">
            {post.excerpt}
          </p>
        </header>

        <div className="prose prose-lg prose-invert max-w-none">
          <div className="bg-gradient-to-br from-cosmic-purple-900/30 to-space-dark/60 
                          backdrop-blur-sm border border-cosmic-purple-500/20 rounded-xl p-8">
            
            <h2 className="text-2xl font-bold text-cosmic-purple-100 mb-4">Câu chuyện của một "dev hàng tồn kho"</h2>
            
            <p className="text-cosmic-purple-200 mb-6">
              Chào mọi người! Mình là Tuấn Anh, 30 tuổi, hiện tại đang làm developer full-time và 
              dạy lập trình part-time. Nhưng trước khi trở thành dev như bây giờ, mình đã trải qua 
              một hành trình đầy thách thức và... thất bại.
            </p>

            <h3 className="text-xl font-semibold text-cosmic-purple-100 mb-3">Những lần "thi trượt" đáng nhớ</h3>
            
            <div className="space-y-4 mb-6">
              <div className="bg-cosmic-purple-800/20 rounded-lg p-4 border-l-4 border-cosmic-purple-500">
                <p className="text-cosmic-purple-200">
                  <strong className="text-cosmic-purple-100">Thi vào trường An ninh mạng:</strong> 
                  Trượt 3 lần liên tiếp. Mỗi lần thi là mỗi lần hy vọng rồi thất vọng.
                </p>
              </div>
              
              <div className="bg-cosmic-purple-800/20 rounded-lg p-4 border-l-4 border-cosmic-purple-500">
                <p className="text-cosmic-purple-200">
                  <strong className="text-cosmic-purple-100">Thi công chức:</strong> 
                  Đứng thứ 11 trong khi chỉ tuyển 10 người. Sai lệch đúng 1 bậc!
                </p>
              </div>
              
              <div className="bg-cosmic-purple-800/20 rounded-lg p-4 border-l-4 border-cosmic-purple-500">
                <p className="text-cosmic-purple-200">
                  <strong className="text-cosmic-purple-100">Thi an ninh hàng không:</strong> 
                  Một lần nữa, kết quả không như mong đợi.
                </p>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-cosmic-purple-100 mb-3">Hành trình sinh tồn</h3>
            
            <p className="text-cosmic-purple-200 mb-4">
              Sau những lần thất bại, mình phải làm đủ thứ nghề để kiếm sống:
            </p>
            
            <ul className="list-disc list-inside text-cosmic-purple-200 mb-6 space-y-2">
              <li>Mở shop bán hàng (và thất bại)</li>
              <li>Chạy xe ôm công nghệ</li>
              <li>Làm bảo vệ tại chính công ty mà giờ mình đang làm dev</li>
            </ul>

            <h3 className="text-xl font-semibold text-cosmic-purple-100 mb-3">Bước ngoặt: Học lập trình qua YouTube</h3>
            
            <p className="text-cosmic-purple-200 mb-4">
              Trong lúc làm bảo vệ, mình bắt đầu tự học lập trình qua YouTube. Từng dòng code, 
              từng video tutorial, mình kiên trì học tập và thực hành.
            </p>
            
            <p className="text-cosmic-purple-200 mb-6">
              Và rồi, điều kỳ diệu đã xảy ra. Từ một người bảo vệ, mình đã trở thành developer 
              của chính công ty đó!
            </p>

            <h3 className="text-xl font-semibold text-cosmic-purple-100 mb-3">Hiện tại</h3>
            
            <p className="text-cosmic-purple-200 mb-4">
              Hiện tại mình đang:
            </p>
            
            <ul className="list-disc list-inside text-cosmic-purple-200 mb-6 space-y-2">
              <li>Làm developer full-time</li>
              <li>Dạy lập trình part-time</li>
              <li>Chia sẻ kinh nghiệm qua blog và video</li>
              <li>Giúp đỡ những người có hoàn cảnh tương tự</li>
            </ul>

            <h3 className="text-xl font-semibold text-cosmic-purple-100 mb-3">Thông điệp</h3>
            
            <div className="bg-gradient-to-r from-cosmic-purple-500/20 to-purple-500/20 
                            rounded-lg p-6 border border-cosmic-purple-400/30">
              <p className="text-cosmic-purple-100 text-lg font-medium">
                "Thất bại không phải là kết thúc, mà là bước đệm cho thành công. 
                Quan trọng là bạn có tiếp tục hay không."
              </p>
            </div>
            
            <p className="text-cosmic-purple-200 mt-6">
              Mình chia sẻ câu chuyện này để động viên những bạn đang trong giai đoạn khó khăn. 
              Đừng từ bỏ ước mơ, hãy kiên trì học hỏi và phát triển bản thân. 
              Ai cũng có thể thành công, chỉ cần không bỏ cuộc!
            </p>

          </div>
        </div>

        <footer className="mt-12 pt-8 border-t border-cosmic-purple-500/20">
          <div className="text-center">
            <p className="text-cosmic-purple-300 mb-2">Cảm ơn bạn đã đọc!</p>
            <p className="text-cosmic-purple-400 text-sm">
              Nếu câu chuyện này có ích cho bạn, hãy chia sẻ để động viên thêm nhiều người khác nhé!
            </p>
          </div>
        </footer>
      </div>
    </article>
  );
};

export default BlogPost;