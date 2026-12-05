// =====================================================
// =====================================================

export const profile = {
  name: "Bùi Hải Đăng",
  role: "Fullstack Node.js Developer",
  tagline:
    "Sinh viên Kỹ thuật phần mềm tại FPT University, tập trung vào backend và đang mở rộng sang fullstack.",
  about: [
    "Mình là sinh viên Kỹ thuật phần mềm tại FPT University, tập trung vào backend và đang phát triển thêm kỹ năng fullstack với Node.js.",
    "Mình đang tìm cơ hội thực tập (OJT) để học hỏi và đóng góp trong môi trường làm sản phẩm thật.", // TODO: sửa lại theo ý bạn
  ],
  email: "danghaibui6@gmail.com", // TODO: kiểm tra lại, đây là email sẽ hiện công khai trên web
  github: "https://github.com/NOXELUM",
  linkedin: "www.linkedin.com/in/buihaidangdev", // TODO: dán link LinkedIn, để trống thì sẽ ẩn
  cv: "/cv.pdf", // TODO: bỏ file CV vào thư mục public/ và đặt tên cv.pdf
};

export const skills = [
  { group: "Ngôn ngữ", items: ["Java", "JavaScript", "TypeScript", "SQL"] },
  { group: "Backend", items: ["Node.js", "Express", "Spring", "REST API"] },
  { group: "Frontend", items: ["React"] },
  { group: "Database", items: ["PostgreSQL", "MySQL"] },
  { group: "Tools", items: ["Git", "Linux", "Docker", "Bun"] },
];
// Mẹo: chỉ ghi những gì bạn thật sự dùng được, nhà tuyển dụng sẽ hỏi.

export const projects = [
  {
    title: "SupportHub AI",
    summary:
      "Hệ thống helpdesk/ticketing có hỗ trợ AI. Dự án cá nhân dùng để luyện thiết kế hệ thống và làm sản phẩm từ đầu.", // TODO: sửa cho đúng thực tế
    stack: ["Spring Boot", "React", "PostgreSQL"],
    demo: "", // TODO: link demo, để trống thì ẩn nút
    repo: "", // TODO: link GitHub
    image: "", // TODO: ví dụ '/projects/supporthub.png' (bỏ ảnh vào public/projects/)
  },
  {
    title: "Sports Center Management",
    summary:
      "Dự án nhóm full-stack quản lý trung tâm thể thao. Phần mình đóng góp: REST API, phân quyền, PostgreSQL, kiểm thử và tài liệu Swagger.",
    stack: ["REST API", "PostgreSQL", "Swagger"], // TODO: thêm ngôn ngữ/framework đã dùng
    demo: "https://sports-center-management.vercel.app/",
    repo: "https://github.com/NOXELUM/sports-center-management", // TODO: link repo (repo thuộc tổ chức HoiLauChay)
    image: "",
  },
  {
    title: "Focus Quest",
    summary:
      "Web app học tập có game hóa (XP, level, streak, phần thưởng) giúp giảm xao nhãng khi học.",
    stack: ["React", "TanStack"],
    demo: "",
    repo: "",
    image: "",
  },
];
