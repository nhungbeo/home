# Hệ thống Quản lý Nội dung JSON

## Tổng quan

Thư mục này chứa tất cả nội dung của trang web dưới dạng JSON để dễ dàng quản lý và cập nhật. Thay vì hardcode nội dung trong components, giờ tất cả dữ liệu được lưu trong các file JSON riêng biệt.

## Cấu trúc File

### 📁 `personal.json`
Chứa thông tin cá nhân:
- Tên, tiêu đề, subtitle
- Email, vị trí địa lý
- Avatar path
- Bio/giới thiệu
- Links mạng xã hội

### 📁 `projects.json`
Danh sách tất cả dự án:
- ID, tên dự án
- URL demo và GitHub
- Mô tả dự án
- Tech stack sử dụng
- Hình ảnh, category
- Featured status
- Năm thực hiện

### 📁 `skills.json`  
Kỹ năng được chia thành 3 nhóm:
- `frontend`: React, Vue.js, JavaScript...
- `backend`: Node.js, Express, Database...
- `tools`: Git, VS Code, Docker...

Mỗi skill có:
- `name`: Tên công nghệ
- `level`: Mức độ thành thạo (0-100)
- `icon`: Emoji đại diện

### 📁 `blog-posts.json`
Danh sách bài viết blog:
- ID, tiêu đề, category
- Excerpt (mô tả ngắn)
- Read time, date, slug
- Tags để phân loại

### 📁 `categories.json`
Danh sách categories cho projects:
- "All", "AI Tools", "Web Development"...

### 📁 `ui-content.json`
Tất cả text trong giao diện:
- Navigation labels
- Section titles và descriptions  
- Button text
- Messages và notifications
- SEO meta data

## Cách Sử dụng

### 1. Import hook trong component:
\`\`\`javascript
import { useProjects, usePersonalInfo, useSkills } from '../hooks/useContent'
\`\`\`

### 2. Sử dụng data:
\`\`\`javascript
const { projects, categories, getProjectsByCategory } = useProjects()
const personalInfo = usePersonalInfo()
const { skills, getSkillsByCategory } = useSkills()
\`\`\`

### 3. Render data:
\`\`\`javascript
<h1>{personalInfo.title}</h1>
<p>{personalInfo.bio}</p>

{projects.map(project => (
  <div key={project.id}>{project.name}</div>
))}
\`\`\`

## Lợi ích

✅ **Tách biệt Data & Logic**: Nội dung không còn hardcode trong components
✅ **Dễ dàng cập nhật**: Chỉ cần edit file JSON 
✅ **Có thể đa ngôn ngữ**: Dễ dàng tạo thêm file cho các ngôn ngữ khác
✅ **API-ready**: Có thể chuyển sang fetch từ API sau này  
✅ **Version control**: Track changes trong nội dung
✅ **Type safety**: Hook cung cấp helper methods

## Quy tắc Chỉnh sửa

1. **Luôn backup** file trước khi sửa đổi lớn
2. **Validate JSON** sau khi chỉnh sửa (dùng JSON validator)  
3. **Test local** trước khi commit changes
4. **Consistent formatting**: Giữ format đẹp và consistent
5. **Không xóa field** đang được sử dụng trong components

## Development

Khi thêm field mới:
1. Thêm vào file JSON tương ứng
2. Update hook nếu cần helper method mới
3. Update component để sử dụng field mới
4. Test và commit

Hệ thống này giúp việc quản lý nội dung trang web trở nên dễ dàng và chuyên nghiệp hơn! 🚀