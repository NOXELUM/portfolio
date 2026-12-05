// =====================================================
// =====================================================

export const profile = {
  name: "Bùi Hải Đăng",
  role: "Fullstack Developer Intern",
  tagline:
    "Sinh viên Kỹ thuật phần mềm tại FPT University, tập trung vào backend và đang mở rộng sang fullstack.",
  about: [
    "Mình là sinh viên Kỹ thuật phần mềm tại FPT University (học kỳ 5/9), tập trung vào backend và đang phát triển thêm kỹ năng fullstack với TypeScript, Node.js và React.",
    "Mình đang tìm cơ hội thực tập (OJT) fullstack, thiên về backend, để học hỏi từ mentor và đóng góp trong môi trường làm sản phẩm thật.",
  ],
  email: "danghaibui6@gmail.com",
  github: "https://github.com/NOXELUM",
  linkedin: "https://www.linkedin.com/in/buihaidangdev", // đã thêm https:// để link không bị 404
  cv: "/cv.pdf", // thay bằng file BuiHaiDang_Fullstack_OJT.pdf, đặt tên cv.pdf trong public/
};

export const skills = [
  { group: "Ngôn ngữ", items: ["TypeScript", "Java", "JavaScript", "SQL"] },
  {
    group: "Backend",
    items: ["Node.js", "Express", "Prisma", "REST API", "Java Servlet/JSP"],
  },
  { group: "Frontend", items: ["React", "HTML/CSS"] },
  { group: "Database", items: ["PostgreSQL", "SQL Server"] },
  { group: "Tools", items: ["Git", "GitHub", "Swagger/OpenAPI", "Bun"] },
  { group: "Đang học", items: ["Spring Boot"] },
];
// Đã bỏ: Spring (mới đang học), MySQL, Docker, Linux (không thấy trong 2 repo, chưa có bằng chứng).
// Muốn thêm lại thì chỉ thêm khi bạn trả lời được câu hỏi phỏng vấn về nó.

export const projects = [
  {
    title: "Sports Center Management",
    summary:
      "Dự án nhóm 5 người (09/2026 – 11/2026): quản lý đặt lịch, lớp học, hội viên và báo cáo cho trung tâm thể thao. Phần mình làm: REST API backend (báo cáo, đặt lịch và ghi danh, danh sách lớp của huấn luyện viên) với phân quyền, validation và kiểm thử; cùng một phần frontend (slot picker, lịch lễ tân).",
    stack: [
      "TypeScript",
      "Express",
      "Prisma",
      "PostgreSQL",
      "React",
      "OpenAPI/Swagger",
    ],
    demo: "https://sports-center-management.vercel.app/",
    repo: "https://github.com/NOXELUM/sports-center-management",
    image: "", // TODO: bỏ ảnh chụp màn hình vào public/projects/ rồi điền, ví dụ '/projects/sports-center.png'
  },
  {
    title: "Lẩu Truyện",
    summary:
      "Web đọc truyện tranh online (môn PRJ301, SWR302), nhóm 4 người, 06/2026 – 07/2026, viết bằng Java Servlet/JSP theo mô hình MVC. Phần mình làm: thiết kế lại trang cá nhân, các màn hình đọc truyện dạng single-page, đánh giá và bình luận, lịch sử đọc, quản lý mã giảm giá cho admin, giao diện Publisher dashboard và trang chủ (responsive mobile).",
    stack: ["Java Servlet", "JSP/JSTL", "JDBC/JPA", "SQL Server", "JavaScript"],
    demo: "",
    repo: "https://github.com/NOXELUM/PRJ301_SWR302_MangaPage",
    image: "", // TODO: ảnh chụp màn hình
  },
  {
    title: "Focus Quest",
    summary:
      "Web app học tập có game hóa (XP, level, streak, phần thưởng) giúp giảm xao nhãng khi học.",
    stack: ["React", "TanStack"],
    demo: "",
    repo: "", // TODO: thêm link repo nếu có, nhà tuyển dụng sẽ muốn xem code
    image: "",
  },
];

// SupportHub AI đã được bỏ khỏi danh sách vì chưa làm.
// Khi nào bắt đầu làm thật thì thêm lại, ghi rõ trạng thái "đang làm".
