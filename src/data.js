// Toàn bộ nội dung nằm ở đây (VI/EN). Sửa file này là đủ, không cần đụng vào component.

export const profile = {
  name: "Bùi Hải Đăng",
  handle: "NOXELUM",
  role: "Fullstack Developer",
  email: "danghaibui6@gmail.com",
  github: "https://github.com/NOXELUM",
  linkedin: "https://www.linkedin.com/in/buihaidangdev",
  cv: "/cv.pdf",
  // Ảnh chân dung: bỏ file vào public/ (vd. public/me.jpg, tỉ lệ 4:5, ~800x1000px, dưới 200KB) rồi điền '/me.jpg'. Để rỗng thì ẩn.
  photo: "/me.jpg",
  status: {
    vi: "Đang tìm OJT fullstack · thiên backend",
    en: "Open to fullstack OJT · backend-leaning",
  },
  tagline: {
    vi: "Sinh viên Kỹ thuật phần mềm tại FPT University. Mình thiên về backend, và thích nối nó với một giao diện dùng cho trơn tru.",
    en: "Software Engineering student at FPT University. I lean toward backend, and I like wiring it up to an interface that feels smooth.",
  },
  about: [
    {
      vi: "Mình đang học kỳ 5/9 ngành Kỹ thuật phần mềm ở FPT University (GPA 8.0/10). Mình tập trung vào backend với TypeScript, Node.js và Spring Boot, bên cạnh đó làm quen phần frontend với React.",
      en: "I'm in semester 5 of 9 studying Software Engineering at FPT University (GPA 8.0/10), focused on backend with TypeScript, Node.js and Spring Boot, and picking up frontend with React alongside.",
    },
    {
      vi: "Mình muốn đi OJT ở nơi làm sản phẩm thật, có mentor kèm, để viết code người khác đọc và bảo trì được, và dùng AI đúng chỗ.",
      en: "I want an OJT on a real product with a mentor, to write code others can read and maintain, and to use AI where it actually helps.",
    },
  ],
};

export const marquee = [
  "TypeScript",
  "Express",
  "Prisma",
  "PostgreSQL",
  "React",
  "OpenAPI",
  "Java Servlet",
  "SQL Server",
  "Git",
  "Bun",
];

export const stack = [
  {
    group: { vi: "Ngôn ngữ", en: "Languages" },
    items: ["TypeScript", "Java", "JavaScript", "SQL"],
  },
  {
    group: { vi: "Backend", en: "Backend" },
    items: ["Node.js", "Express", "Prisma", "REST API", "Java Servlet/JSP"],
  },
  { group: { vi: "Frontend", en: "Frontend" }, items: ["React", "HTML/CSS"] },
  {
    group: { vi: "Cơ sở dữ liệu", en: "Database" },
    items: ["PostgreSQL", "SQL Server"],
  },
  {
    group: { vi: "Công cụ", en: "Tools" },
    items: ["Git", "GitHub", "Swagger/OpenAPI", "Bun"],
  },
  {
    group: { vi: "Đang học", en: "Learning" },
    items: ["Spring Boot"],
    learning: true,
  },
];

export const projects = [
  {
    id: "01",
    title: "Sports Center Management",
    period: "09/2026 – 11/2026",
    team: { vi: "Nhóm 5 người", en: "Team of 5" },
    summary: {
      vi: "Hệ thống quản lý đặt lịch, lớp học, hội viên và báo cáo cho một trung tâm thể thao.",
      en: "A system for bookings, classes, memberships and reporting at a sports center.",
    },
    mine: [
      {
        vi: "REST API cho báo cáo, đặt lịch và ghi danh, danh sách lớp của huấn luyện viên",
        en: "Backend REST APIs: reports, booking and enrollment, trainer class rosters",
      },
      {
        vi: "Phân quyền, validation bằng Zod, tài liệu OpenAPI/Swagger và test tự động",
        en: "Authorization, Zod validation, OpenAPI/Swagger docs and automated tests",
      },
      {
        vi: "Một phần frontend: chọn khung giờ và lịch cho lễ tân",
        en: "Part of the frontend: slot picker and reception calendar",
      },
    ],
    stack: [
      "TypeScript",
      "Express",
      "Prisma",
      "PostgreSQL",
      "React",
      "OpenAPI",
    ],
    demo: "https://sports-center-management.vercel.app/",
    repo: "https://github.com/NOXELUM/sports-center-management",
  },
  {
    id: "02",
    title: "Lẩu Truyện",
    period: "06/2026 – 07/2026",
    team: { vi: "Nhóm 4 người", en: "Team of 4" },
    summary: {
      vi: "Web đọc truyện tranh online cho môn PRJ301 và SWR302, viết bằng Java Servlet/JSP theo mô hình MVC.",
      en: "An online manga reading site (courses PRJ301, SWR302) built with Java Servlet/JSP in an MVC structure.",
    },
    mine: [
      {
        vi: "Làm lại trang cá nhân và các màn hình đọc truyện kiểu single-page",
        en: "Redesigned the profile page and the single-page reader screens",
      },
      {
        vi: "Đánh giá, bình luận và lịch sử đọc",
        en: "Ratings, comments, reading history",
      },
      {
        vi: "Quản lý mã giảm giá cho admin, dashboard cho Publisher, trang chủ responsive",
        en: "Coupon management (admin), Publisher dashboard, responsive home page",
      },
    ],
    stack: ["Java Servlet", "JSP/JSTL", "JDBC/JPA", "SQL Server", "JavaScript"],
    // TODO: repo PRJ301_SWR302_MangaPage đang private (khách truy cập sẽ gặp 404). Điền link khi mở public.
    repo: "",
  },
  {
    id: "03",
    title: "Focus Quest",
    period: "Side project",
    team: { vi: "Cá nhân", en: "Solo" },
    summary: {
      vi: "Web app học tập có game hóa (XP, level, streak, phần thưởng), làm ra để đỡ xao nhãng khi học.",
      en: "A gamified study app (XP, levels, streaks, rewards) built to cut distraction while studying.",
    },
    mine: [],
    stack: ["React", "TanStack"],
    status: { vi: "Đang làm", en: "In progress" },
    demo: "",
    repo: "https://github.com/NOXELUM/Focus-Quest",
  },
  {
    id: "04",
    title: "SupportHub AI",
    period: "10/2026 – nay",
    team: { vi: "Cá nhân", en: "Solo" },
    summary: {
      vi: "Hệ thống helpdesk để quản lý ticket hỗ trợ khách hàng, có 3 vai trò: khách hàng, nhân viên hỗ trợ và quản trị viên. Mới ở giai đoạn 1, chưa có phần AI.",
      en: "A helpdesk system for managing customer support tickets with three roles: customer, support agent and admin. Phase 1 is in development; the AI part comes later.",
    },
    mine: [],
    // TODO: chưa liệt kê stack vì repo mới có docs/docker-compose, chưa có code backend/frontend. Điền khi có.
    stack: [],
    status: { vi: "Đang làm", en: "In progress" },
    demo: "",
    repo: "https://github.com/NOXELUM/SupportHub-AI",
  },
];

export const trace = [
  {
    title: "React client",
    text: {
      vi: "Chọn khung giờ và lịch lễ tân (một phần frontend)",
      en: "Slot picker and reception calendar (part of the frontend)",
    },
  },
  {
    title: "Express route",
    text: {
      vi: "REST API cho báo cáo, đặt lịch và ghi danh, danh sách lớp của huấn luyện viên. Có tài liệu OpenAPI/Swagger",
      en: "REST APIs: reports, booking & enrollment, trainer class rosters. Documented with OpenAPI/Swagger",
    },
  },
  {
    title: "Guard",
    text: {
      vi: "Phân quyền và validation bằng Zod",
      en: "Authorization and Zod validation",
    },
  },
  {
    title: "Prisma",
    text: {
      vi: "Lớp truy cập dữ liệu của backend",
      en: "The backend data-access layer",
    },
  },
  {
    title: "PostgreSQL",
    text: { vi: "Cơ sở dữ liệu của hệ thống", en: "The system database" },
  },
];

// 6 pull request đã merge (tên nhánh lấy từ lịch sử git của repo)
export const prs = [
  {
    n: 199,
    branch: "feat/booking-slot-grid",
    text: {
      vi: "Lưới chọn khung giờ đặt lịch (frontend)",
      en: "Booking slot grid (frontend)",
    },
  },
  {
    n: 224,
    branch: "feat/booking-enrollment-views",
    text: {
      vi: "Màn hình đặt lịch và ghi danh",
      en: "Booking and enrollment views",
    },
  },
  {
    n: 227,
    branch: "feat/coach-classes",
    text: {
      vi: "Danh sách lớp của huấn luyện viên",
      en: "Coach class listing",
    },
  },
  {
    n: 229,
    branch: "feat/member-facility-course-reports",
    text: {
      vi: "Báo cáo hội viên, cơ sở và khóa học",
      en: "Member, facility and course reports",
    },
  },
  {
    n: 311,
    branch: "feat/api-admin-list-priority-order",
    text: {
      vi: "Thứ tự ưu tiên cho danh sách admin (API)",
      en: "Priority ordering for admin lists (API)",
    },
  },
  {
    n: 335,
    branch: "fix/rbac-coach-member-role-overlap",
    text: {
      vi: "Sửa chồng chéo vai trò coach/member trong phân quyền",
      en: "Fix coach/member role overlap in RBAC",
    },
  },
];

// Chương "Trace": mô phỏng minh hoạ luồng đặt lịch (endpoint và số liệu chỉ để minh hoạ)
export const traceStory = {
  eyebrow: {
    vi: "Một request đi qua hệ thống",
    en: "One request through the system",
  },
  title: { vi: "Backend nhìn từ bên trong", en: "A backend, from the inside" },
  lead: {
    vi: "Một lượt đặt lịch ở Sports Center đi qua năm lớp. Bấm gửi để xem tia sáng chạy từ giao diện xuống cơ sở dữ liệu, rồi quay ngược lại.",
    en: "A booking in Sports Center passes through five layers. Press send to watch the pulse run from the UI down to the database and back.",
  },
  send: { vi: "Gửi request", en: "Send request" },
  again: { vi: "Gửi lại", en: "Send again" },
  running: { vi: "Đang chạy…", en: "Running…" },
  note: {
    vi: "Đây là mô phỏng để minh hoạ, endpoint và số liệu không phải dữ liệu thật.",
    en: "An illustrative simulation: the endpoint and values are examples, not real data.",
  },
  head: "POST /api/bookings",
  steps: [
    { vi: "gửi { slotId, memberId }", en: "sends { slotId, memberId }" },
    {
      vi: "khớp route, gọi controller",
      en: "route matched, controller called",
    },
    { vi: "đủ quyền, body hợp lệ (Zod)", en: "authorized, body valid (Zod)" },
    { vi: "INSERT booking", en: "INSERT booking" },
    { vi: "commit", en: "commit" },
  ],
  res: '201 Created { "id": 1042, "status": "CONFIRMED" }',
};

export const education = {
  school: "FPT University",
  degree: { vi: "Cử nhân Kỹ thuật phần mềm", en: "B.Sc. Software Engineering" },
  period: "08/2024 – 2028",
  note: { vi: "Học kỳ 5/9 · GPA 8.0/10", en: "Semester 5 of 9 · GPA 8.0/10" },
};

export const ui = {
  nav: {
    work: { vi: "Dự án", en: "Work" },
    stack: { vi: "Công nghệ", en: "Stack" },
    about: { vi: "Về mình", en: "About" },
    contact: { vi: "Liên hệ", en: "Contact" },
  },
  scroll: { vi: "Cuộn xuống", en: "Scroll" },
  keyHint: {
    vi: "Rê chuột lên bàn phím để phím lún xuống, bấm một phím để gửi request. Số 01, 02, 03 là dự án đã dùng công nghệ đó.",
    en: "Move the pointer to press keys, click to send a request. The numbers 01, 02, 03 mark the projects that used it.",
  },
  workTitle: { vi: "Những thứ mình đã làm", en: "Things I have built" },
  workLead: {
    vi: "Bốn dự án, mình ghi rõ từng phần mình làm.",
    en: "Four projects, with my part spelled out.",
  },
  myPart: { vi: "Phần của mình", en: "My part" },
  code: { vi: "Mã nguồn", en: "Source" },
  demo: { vi: "Bản demo", en: "Live demo" },
  stackTitle: { vi: "Công nghệ mình dùng", en: "What I work with" },
  stackLead: {
    vi: "Chỉ liệt kê những gì mình đã dùng trong dự án.",
    en: "Only what I've actually used in projects.",
  },
  aboutTitle: { vi: "Về mình", en: "About me" },
  contactTitle: { vi: "Làm việc cùng nhau nhé?", en: "Let's work together?" },
  contactLead: {
    vi: "Mình đang tìm chỗ OJT fullstack. Nhắn email là cách mình trả lời nhanh nhất.",
    en: "I'm looking for a fullstack OJT. Email is the fastest way.",
  },
  kbHint: {
    vi: "> bấm một phím để gửi request",
    en: "> press a key to send a request",
  },
  kbLearning: { vi: "đang học", en: "learning" },
  kbUsed: { vi: "dự án", en: "projects" },
  kbNone: {
    vi: "chưa gắn với dự án nào ở trên",
    en: "not tied to a specific project",
  },
  avail: {
    title: { vi: "Thông tin nhanh", en: "Quick facts" },
    rows: [
      {
        k: { vi: "Đang tìm", en: "Looking for" },
        v: {
          vi: "OJT fullstack, thiên backend",
          en: "Fullstack OJT, backend-leaning",
        },
      },
      {
        k: { vi: "Công nghệ chính", en: "Main stack" },
        v: {
          vi: "TypeScript · Node.js · Express · PostgreSQL · React",
          en: "TypeScript · Node.js · Express · PostgreSQL · React",
        },
      },
      {
        k: { vi: "Đang học", en: "Learning" },
        v: { vi: "Spring Boot", en: "Spring Boot" },
      },
      {
        k: { vi: "Địa điểm", en: "Location" },
        v: { vi: "TP. Hồ Chí Minh", en: "Ho Chi Minh City" },
      },
      {
        k: { vi: "Liên hệ", en: "Contact" },
        v: { vi: "Email hoặc LinkedIn", en: "Email or LinkedIn" },
      },
    ],
    subject: {
      vi: "Trao đổi về cơ hội OJT – Bùi Hải Đăng",
      en: "About an OJT opportunity – Bùi Hải Đăng",
    },
    cta: { vi: "Gửi email cho mình", en: "Email me" },
  },
  copy: { vi: "Sao chép email", en: "Copy email" },
  copied: { vi: "Đã sao chép", en: "Copied" },
  cv: { vi: "Tải CV", en: "Download CV" },
  boot: [
    "> khởi động noxelum…",
    "> nạp dự án … ok",
    "> nạp công nghệ … ok",
    "> sẵn sàng.",
  ],
  bootEn: [
    "> booting noxelum…",
    "> loading projects … ok",
    "> loading stack … ok",
    "> ready.",
  ],
  skip: { vi: "Bỏ qua", en: "Skip" },
  built: { vi: "Thiết kế & code bởi Đăng", en: "Designed & coded by Đăng" },
};
