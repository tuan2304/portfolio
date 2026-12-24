export type Lang = "en" | "vi";

export type Shot = { src: string; alt: Record<Lang, string> };

const shot = (file: string, en: string, vi: string): Shot => ({ src: `/shots/${file}.webp`, alt: { en, vi } });

type FeaturedText = {
  tagline: string;
  body: string;
  points: string[];
  /** Label of the button that turns the print over. */
  flip: string;
  backTitle: string;
  /** Written on the back of the print, as steps. SportArena shows code instead. */
  backSteps?: string[];
};

export type Featured = {
  id: string;
  name: string;
  period: string;
  /** Left out when the source is private. */
  repo?: string;
  demo?: string;
  stack: string[];
  /** How the print is laid out, like choosing a layout at a real booth. */
  layout: "four" | "side" | "one-three";
  shots: Shot[];
  backCode?: string;
  text: Record<Lang, FeaturedText>;
};

export const featured: Featured[] = [
  {
    id: "sportarena",
    name: "SportArena",
    period: "09/2026",
    repo: "https://github.com/tuan2304/sportarena",
    demo: "https://pickleball-booking-mu-three.vercel.app",
    stack: ["Next.js 16", "React 19", "Tailwind v4", "Expo", "Supabase", "PostgreSQL", "PayOS", "Vitest", "Playwright"],
    layout: "four",
    shots: [
      shot("sportarena-home", "SportArena home page", "Trang chủ SportArena"),
      shot("sportarena-clubs", "List of sports venues with search and filters", "Danh sách cụm sân có tìm kiếm và bộ lọc"),
      shot("sportarena-matches", "Open matches looking for players", "Các kèo đang tìm người chơi"),
      shot("sportarena-night", "SportArena home page in dark mode", "Trang chủ SportArena ở giao diện tối"),
    ],
    backCode: `alter table bookings
  add constraint no_overlap
  exclude using gist (
    court_id with =,
    tstzrange(starts_at, ends_at)
      with &&
  );`,
    text: {
      en: {
        tagline: "Book a sports court, or find people to play with. Built alone.",
        body: "A web app and an Expo mobile app on one Supabase database. Players hold a slot for 15 minutes and pay the deposit by VietQR; the money goes straight to the court owner.",
        points: [
          "Two people can't book the same hour: Postgres itself rejects the second one.",
          "Row Level Security on every table, with its own SQL tests.",
          "More than 400 Vitest tests, plus Playwright runs on every push.",
        ],
        flip: "Turn over to see the code",
        backTitle: "The rule that stops double bookings (simplified)",
      },
      vi: {
        tagline: "Đặt sân thể thao, hoặc tìm người chơi cùng. Tự làm một mình.",
        body: "Web và app Expo dùng chung một database Supabase. Người chơi giữ chỗ 15 phút rồi cọc bằng VietQR, tiền về thẳng tài khoản chủ sân.",
        points: [
          "Hai người không thể đặt trùng giờ: chính Postgres từ chối người đến sau.",
          "Mọi bảng đều có Row Level Security, kèm bộ test SQL riêng.",
          "Hơn 400 test Vitest, thêm Playwright chạy ở mỗi lần push.",
        ],
        flip: "Lật ảnh xem code",
        backTitle: "Ràng buộc chặn đặt trùng giờ (rút gọn)",
      },
    },
  },
  {
    id: "web96",
    name: "96 Photobooth Online",
    period: "11/2026",
    demo: "https://web96-photobooth.web96-photobooth.workers.dev",
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Cloudflare"],
    layout: "side",
    shots: [
      shot("web96-home", "96 Photobooth Online home page dressed for Christmas", "Trang chủ 96 Photobooth Online mùa Giáng sinh"),
      shot("web96-studio", "Welcome screen with two photo strips and red curtains", "Màn hình chào với hai dải ảnh và rèm đỏ"),
      shot("web96-layout", "First step, choosing a photo layout", "Bước đầu tiên, chọn bố cục ảnh"),
      shot("web96-collection", "Collection of photo frames", "Bộ sưu tập khung ảnh"),
    ],
    text: {
      en: {
        tagline: "A photobooth that runs in the browser, for my internship company.",
        body: "Guests pick a layout and a frame, take their photos, decorate them and save the print. Two of us build it, and I mainly take care of the interface.",
        points: [
          "It feels like a real booth: curtains open, each step has its own backdrop colour, and the photo prints out at the end.",
          "Works from a 320 px phone to the tall screen that stands at the counter.",
          "Dresses itself for 12 holidays by date, like the Christmas look in these photos.",
        ],
        flip: "Turn over to see the five steps",
        backTitle: "Five steps for a guest",
        backSteps: ["Choose a layout", "Choose a frame", "Take the photos", "Decorate with filters and stickers", "Save the finished print"],
      },
      vi: {
        tagline: "Buồng chụp photobooth ngay trên trình duyệt, làm cho công ty mình thực tập.",
        body: "Khách chọn bố cục, chọn khung, chụp, trang trí rồi lưu ảnh về máy. Web do hai người làm, mình phụ trách chính phần giao diện.",
        points: [
          "Giống buồng chụp thật: rèm kéo ra, mỗi bước một màu phông, cuối cùng ảnh in ra từ khe máy.",
          "Dùng được từ điện thoại 320px đến màn hình đứng đặt tại quầy.",
          "Tự đổi giao diện theo 12 dịp lễ, như Giáng sinh trong mấy tấm ảnh này.",
        ],
        flip: "Lật ảnh xem năm bước",
        backTitle: "Năm bước của khách",
        backSteps: ["Chọn bố cục ảnh", "Chọn khung", "Chụp ảnh", "Trang trí bằng bộ lọc và sticker", "Lưu ảnh"],
      },
    },
  },
  {
    id: "my-company",
    name: "My Company",
    period: "11/2026",
    repo: "https://github.com/tuan2304/my-company",
    stack: ["Next.js 16", "React 19", "Node.js", "Claude Code", "Git worktree"],
    layout: "one-three",
    shots: [
      shot("mycompany-office", "Pixel-art office where AI staff sit at their desks", "Văn phòng pixel, nhân viên AI ngồi ở bàn làm việc"),
      shot("mycompany-request", "Window for describing a new piece of work", "Cửa sổ mô tả một công việc mới"),
      shot("mycompany-report", "Result report waiting for approval", "Báo cáo kết quả đang chờ duyệt"),
      shot("mycompany-night", "The same office at night", "Văn phòng đó vào ban đêm"),
    ],
    text: {
      en: {
        tagline: "A small software company staffed by AI, running on your own computer.",
        body: "You describe what you want. An AI director plans it, teams build it in parallel, and nothing reaches your project until you approve it. The pixel office shows who is really doing what.",
        points: [
          "Each worker gets a separate git branch, so your unfinished code stays untouched.",
          "Workers can't open secret files and only run commands you allow.",
          "More than 480 tests, using a fake Claude so they cost nothing to run. MIT licensed.",
        ],
        flip: "Turn over to see how it works",
        backTitle: "From a request to finished code",
        backSteps: [
          "You write the request",
          "The director reads the code and splits the work",
          "You approve the plan",
          "Workers build, one git branch each",
          "Team leads review; the director runs the tests",
          "You approve the result and take the code",
        ],
      },
      vi: {
        tagline: "Một công ty phần mềm nhỏ, nhân viên là AI, chạy ngay trên máy của bạn.",
        body: "Bạn viết điều mình muốn. Giám đốc AI lên kế hoạch, các team làm song song, và chưa có gì vào dự án khi bạn chưa duyệt. Văn phòng pixel cho thấy ai đang làm gì thật.",
        points: [
          "Mỗi nhân viên một nhánh git riêng, không đụng code bạn đang viết dở.",
          "Nhân viên không mở được file bí mật và chỉ chạy lệnh bạn cho phép.",
          "Hơn 480 bài test, dùng Claude giả nên chạy không tốn hạn mức. Giấy phép MIT.",
        ],
        flip: "Lật ảnh xem cách hoạt động",
        backTitle: "Từ yêu cầu đến code hoàn chỉnh",
        backSteps: [
          "Bạn viết yêu cầu",
          "Giám đốc đọc code rồi chia việc",
          "Bạn duyệt kế hoạch",
          "Nhân viên làm, mỗi người một nhánh git",
          "Trưởng nhóm duyệt bài, giám đốc chạy test",
          "Bạn duyệt kết quả và lấy code về",
        ],
      },
    },
  },
];

export type OtherProject = {
  id: string;
  name: Record<Lang, string>;
  body: Record<Lang, string>;
  stack: string;
  period: string;
  repo?: string;
};

export const others: OtherProject[] = [
  {
    id: "n8n",
    name: { en: "n8n agent seminar", vi: "Seminar agent với n8n" },
    body: {
      en: "Tested an order-support agent on a small local model. Rewriting the tool descriptions alone took correct answers from 10 to 16 out of 24.",
      vi: "Thử một agent hỗ trợ đơn hàng trên mô hình nhỏ chạy tại máy. Chỉ viết lại mô tả công cụ, số câu đúng tăng từ 10 lên 16 trên 24.",
    },
    stack: "n8n, Ollama, Python",
    period: "12/2026",
  },
  {
    id: "adas",
    name: { en: "ADAS model car", vi: "Xe mô hình ADAS" },
    body: {
      en: "A model car with driver assistance: a Raspberry Pi reads the road and sends commands to the car, with a 3D simulator for testing first.",
      vi: "Xe mô hình có hỗ trợ lái: Raspberry Pi nhận diện đường rồi gửi lệnh cho xe, có trình mô phỏng 3D để thử trước.",
    },
    stack: "Raspberry Pi 4, ESP32-S3, Python, Panda3D",
    period: "11/2026",
  },
  {
    id: "lumina",
    name: { en: "Lumina", vi: "Lumina" },
    body: {
      en: "Mobile app for reading novels online. I built the back end, in a team.",
      vi: "App đọc tiểu thuyết online. Mình làm back end, trong nhóm.",
    },
    stack: "React Native, MySQL",
    period: "05/2026 – 06/2026",
    repo: "https://github.com/tuan2304/Lumina",
  },
  {
    id: "workflow",
    name: { en: "Workflow", vi: "Workflow" },
    body: {
      en: "Task registration system for a specialization course. Full-stack, in a team.",
      vi: "Hệ thống đăng ký công việc cho đồ án chuyên ngành. Làm full-stack, trong nhóm.",
    },
    stack: "TypeScript",
    period: "03/2026 – 06/2026",
    repo: "https://github.com/tuan2304/workflow",
  },
  {
    id: "onetop",
    name: { en: "Onetop", vi: "Onetop" },
    body: {
      en: "Online clothing shop with products, orders and customer accounts. Full-stack, in a team.",
      vi: "Cửa hàng quần áo online có sản phẩm, đơn hàng và tài khoản khách. Làm full-stack, trong nhóm.",
    },
    stack: "ASP.NET Core MVC, EF Core, SQL Server",
    period: "10/2025 – 12/2025",
    repo: "https://github.com/tuan2304/Onetop",
  },
  {
    id: "lightwerk",
    name: { en: "Lightwerk", vi: "Lightwerk" },
    body: {
      en: "Short-video platform in the style of TikTok, from the ITSS Academy program. Full-stack, in a team.",
      vi: "Nền tảng video ngắn kiểu TikTok, thuộc chương trình ITSS Academy. Làm full-stack, trong nhóm.",
    },
    stack: "Angular, TypeScript, Firebase",
    period: "08/2025 – 09/2025",
    repo: "https://github.com/tuan2304/lightwerk",
  },
];

export const skillGroups = [
  { id: "web", items: ["TypeScript", "JavaScript", "Next.js", "React", "Angular", "Tailwind CSS", "Node.js", "ASP.NET Core MVC"] },
  { id: "mobile", items: ["React Native", "Expo"] },
  { id: "data", items: ["PostgreSQL", "Supabase", "Row Level Security", "MySQL", "SQL Server", "Firebase"] },
  { id: "delivery", items: ["Vitest", "Playwright", "GitHub Actions", "Docker", "Vercel", "Git"] },
  { id: "ai", items: ["Claude Code", "n8n", "Ollama"] },
] as const;

const en = {
  nav: { projects: "Projects", process: "Process", journey: "Experience", contact: "Contact" },
  hero: {
    lead: "I build web and mobile apps, from the database to the screen.",
    sub: "Final-year IT student at Hoa Sen University, interning at 96 Studio, a photo and event company in Ho Chi Minh City. I've been setting up photobooths since 2025, so this page is one.",
    cv: "Download CV",
    work: "See projects",
  },
  booth: {
    shoot: "Take the photo",
    hint: "Press to print another project",
    printing: "Printing…",
    printed: "Printed",
    see: "See",
  },
  projects: {
    title: "Projects, fresh from the printer",
    others: "Other projects",
    flipBack: "Turn back to the photos",
    repo: "Source code",
    demo: "Live demo",
  },
  process: {
    title: "Three, two, one, build",
    body: "I like the parts that rarely get shown off: database constraints, access rules, tests that run on every push. I build with Claude Code, and it follows the same count every time.",
    steps: [
      { title: "Requirements", body: "Ask what people need and what done looks like." },
      { title: "Research", body: "Read the docs and the code that already exists." },
      { title: "Written plan", body: "Put it on paper before touching the code." },
      { title: "Tested build", body: "Write it, test it, and let CI check it again." },
    ],
  },
  journey: {
    title: "Experience and education",
    items: [
      {
        org: "96 Studio",
        role: "Intern, UI and testing",
        time: "11/2026 – now",
        body: "Design and build the interface of the company's online photobooth, from small phones to tall touchscreens. Test the booth app and write up what needs fixing.",
      },
      {
        org: "96photobooth",
        role: "Part-time photobooth setup",
        time: "11/2025 – now",
        body: "Set up photobooth machines for customers.",
      },
      {
        org: "ITSS Academy",
        role: "Web Fullstack Development, certificate",
        time: "06/2025 – 09/2025",
        body: "Three-month training and internship program. Team project: Lightwerk.",
      },
      {
        org: "Hoa Sen University",
        role: "Information Technology",
        time: "2023 – 2027 (expected)",
        body: "Focus on software for web and mobile, including Software Architecture, Interaction Design, Machine Learning and Deep Learning.",
      },
    ],
  },
  skills: {
    title: "Equipment",
    groups: { web: "Web", mobile: "Mobile", data: "Database", delivery: "Testing and delivery", ai: "AI tools" },
    langs: "Languages",
    langItems: "Vietnamese (native), English (TOEIC 510, May 2025)",
  },
  contact: {
    title: "Next in line?",
    body: "Write to me about a project, a job or something you spotted in my code. Email is the fastest way.",
    copy: "Copy email",
    copied: "Email copied",
  },
  footer: "Designed and built by Tuấn in Ho Chi Minh City.",
  toggles: { lang: "Language", toDark: "Darkroom", toLight: "Lights on" },
};

export type Dict = typeof en;

const vi: Dict = {
  nav: { projects: "Dự án", process: "Cách làm", journey: "Kinh nghiệm", contact: "Liên hệ" },
  hero: {
    lead: "Mình làm web và app, từ database ra tới màn hình.",
    sub: "Sinh viên năm cuối CNTT ở Đại học Hoa Sen, đang thực tập tại 96 Studio, công ty chụp ảnh và sự kiện ở TP.HCM. Mình đi lắp photobooth từ 2025, nên trang này cũng là một buồng chụp.",
    cv: "Tải CV",
    work: "Xem dự án",
  },
  booth: {
    shoot: "Chụp",
    hint: "Bấm để in dự án khác",
    printing: "Đang in…",
    printed: "Đã in",
    see: "Xem",
  },
  projects: {
    title: "Dự án vừa in xong",
    others: "Dự án khác",
    flipBack: "Lật lại mặt ảnh",
    repo: "Mã nguồn",
    demo: "Xem bản chạy thật",
  },
  process: {
    title: "Ba, hai, một, làm",
    body: "Mình thích những phần ít ai khoe: ràng buộc trong database, quyền truy cập, test chạy ở mỗi lần push. Mình code cùng Claude Code, và lần nào cũng đếm đủ nhịp này.",
    steps: [
      { title: "Yêu cầu", body: "Hỏi người dùng cần gì, thế nào là xong." },
      { title: "Nghiên cứu", body: "Đọc tài liệu và phần code đang có." },
      { title: "Kế hoạch", body: "Viết ra trước rồi mới đụng tới code." },
      { title: "Làm và test", body: "Code, chạy test, rồi để CI kiểm lại." },
    ],
  },
  journey: {
    title: "Kinh nghiệm và học tập",
    items: [
      {
        org: "96 Studio",
        role: "Thực tập sinh, UI và kiểm thử",
        time: "11/2026 – nay",
        body: "Thiết kế và làm giao diện web photobooth online của công ty, từ điện thoại nhỏ đến màn hình cảm ứng đứng. Kiểm thử app tại quầy và viết báo cáo những chỗ cần sửa.",
      },
      {
        org: "96photobooth",
        role: "Nhân viên part-time, lắp đặt photobooth",
        time: "11/2025 – nay",
        body: "Lắp đặt máy photobooth cho khách hàng.",
      },
      {
        org: "ITSS Academy",
        role: "Web Fullstack Development, có chứng chỉ",
        time: "06/2025 – 09/2025",
        body: "Chương trình đào tạo và thực tập ba tháng. Dự án nhóm: Lightwerk.",
      },
      {
        org: "Đại học Hoa Sen",
        role: "Công nghệ thông tin",
        time: "2023 – 2027 (dự kiến)",
        body: "Tập trung vào phần mềm web và di động, có học Kiến trúc phần mềm, Thiết kế tương tác, Học máy và Học sâu.",
      },
    ],
  },
  skills: {
    title: "Đồ nghề",
    groups: { web: "Web", mobile: "Di động", data: "Database", delivery: "Kiểm thử và triển khai", ai: "Công cụ AI" },
    langs: "Ngôn ngữ",
    langItems: "Tiếng Việt (bản ngữ), tiếng Anh (TOEIC 510, 05/2025)",
  },
  contact: {
    title: "Tới lượt bạn",
    body: "Nhắn mình về một dự án, một công việc, hay một lỗi bạn thấy trong code của mình. Email là nhanh nhất.",
    copy: "Sao chép email",
    copied: "Đã chép email",
  },
  footer: "Tuấn tự thiết kế và xây dựng ở TP.HCM.",
  toggles: { lang: "Ngôn ngữ", toDark: "Phòng tối", toLight: "Bật đèn" },
};

export const dict: Record<Lang, Dict> = { en, vi };
