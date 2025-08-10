import type { MailItem } from "./types"

export const INITIAL_MAILS: MailItem[] = [
  {
    id: "1",
    sender: "Google Workspace",
    subject: "Chào mừng bạn đến với MailLite",
    preview: "Bắt đầu với những mẹo để quản lý hộp thư hiệu quả...",
    body: "Xin chào,\n\nCảm ơn bạn đã thử MailLite. Đây là email chào mừng và một vài gợi ý bắt đầu.\n\nTrân trọng,\nNhóm MailLite",
    time: "Hôm nay",
    unread: true,
    folder: "inbox",
    fromEmail: "no-reply@maillite.dev"
  },
  {
    id: "2",
    sender: "Stripe",
    subject: "Báo cáo doanh thu tháng 8",
    preview: "Tổng doanh thu tháng này tăng 12% so với tháng trước...",
    time: "Hôm qua",
    attachments: true,
    attachmentsList: [
      { name: "bao-cao-thang-8.csv", url: "/attachments/bao-cao-thang-8.csv" },
      { name: "bieu-do.png", url: "/attachments/bieu-do.png" }
    ],
    body: "Xin chào,\n\nĐính kèm là báo cáo doanh thu tháng 8. Vui lòng xem file CSV và biểu đồ tổng hợp.\n\nTrân trọng,\nStripe",
    fromEmail: "reports@stripe.com",
    folder: "inbox"
  },
  {
    id: "3",
    sender: "Figma",
    subject: "Bạn đã được mời vào dự án",
    preview: "Hãy xem qua mockup mới và để lại nhận xét...",
    time: "2 ngày trước",
    folder: "inbox",
    body: "Bạn vừa được mời tham gia dự án 'Website Redesign'.\nHãy mở file để xem và comment giúp chúng tôi.",
    fromEmail: "updates@figma.com"
  },
  {
    id: "4",
    sender: "Vercel",
    subject: "Triển khai thành công",
    preview: "Bản phát hành mới của bạn đã được triển khai...",
    time: "3 ngày trước",
    folder: "inbox",
    body: "Xin chúc mừng,\n\nDeploy đã thành công. Bạn có thể truy cập bản phát hành mới ngay bây giờ.\n\nĐội ngũ Vercel",
    fromEmail: "no-reply@vercel.com"
  },
  {
    id: "5",
    sender: "Github",
    subject: "Có 2 PR đang chờ bạn review",
    preview: "Hãy xem các thay đổi liên quan đến UI và API...",
    time: "4 ngày trước",
    folder: "inbox",
    body: "Có 2 Pull Requests đang chờ:\n- feature/ui-improvements\n- chore/update-deps\n\nVui lòng review.",
    fromEmail: "noreply@github.com"
  },
  {
    id: "6",
    sender: "Booking",
    subject: "Xác nhận đặt phòng của bạn",
    preview: "Chúng tôi rất mong được đón tiếp bạn vào tuần tới...",
    time: "5 ngày trước",
    attachments: true,
    attachmentsList: [{ name: "xac-nhan.pdf", url: "/attachments/xac-nhan.pdf" }],
    folder: "inbox",
    body: "Xin chào,\n\nĐây là xác nhận đặt phòng của bạn (đính kèm PDF). Chúc bạn có kỳ nghỉ vui vẻ!",
    fromEmail: "no-reply@booking.com"
  },
  {
    id: "7",
    sender: "Notion",
    subject: "Mẹo năng suất tuần này",
    preview: "Tự động hóa checklist hàng ngày chỉ với vài bước...",
    time: "6 ngày trước",
    folder: "inbox",
    body: "Mẹo: Sử dụng template checklist và reminders để không bỏ lỡ công việc.",
    fromEmail: "digest@notion.so"
  },
  {
    id: "8",
    sender: "Shopee",
    subject: "Ưu đãi 8.8 siêu sale",
    preview: "Giảm giá đến 50% cho các mặt hàng công nghệ...",
    time: "Tuần trước",
    attachments: true,
    attachmentsList: [{ name: "uu-dai.png", url: "/attachments/bieu-do.png" }],
    folder: "inbox",
    body: "Chỉ hôm nay! Nhấn vào liên kết khuyến mãi để xem ưu đãi.",
    fromEmail: "promo@shopee.vn"
  },
  {
    id: "9",
    sender: "Tôi",
    subject: "Báo cáo sprint gửi team",
    preview: "Đính kèm bảng tổng hợp tiến độ tuần này.",
    time: "Hôm nay",
    attachments: true,
    attachmentsList: [{ name: "sprint-report.csv", url: "/attachments/bao-cao-thang-8.csv" }],
    folder: "sent",
    body: "Đây là báo cáo sprint tuần này. Vui lòng xem file CSV đính kèm.",
    fromEmail: "me@example.com"
  },
  {
    id: "10",
    sender: "Tôi",
    subject: "Mời họp demo sản phẩm",
    preview: "Hẹn gặp mọi người vào 3PM thứ 6.",
    time: "Hôm qua",
    folder: "sent",
    body: "Mời mọi người tham dự buổi demo vào 15:00 thứ 6.",
    fromEmail: "me@example.com"
  }
]