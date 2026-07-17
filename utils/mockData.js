// utils/mockData.js

export const ENVIRONMENT_DATA = {
  // DOCUMENT 1: SMART CITY AND INDUSTRIAL ZONE UPGRADE (SO_12_NQ_HDND)
  smart_city_resolution: {
    metadata: {
      title: "Nghị quyết số 12/NQ-HĐND về Thúc đẩy Đô thị Thông minh & Hạ tầng Số",
      authority: "Hội đồng Nhân dân Tỉnh",
      pages: 58,
      date: "16/07/2026",
      classification: "Khẩn / Tài liệu phục vụ phiên họp thường kỳ"
    },

    // 1. SMART SUMMARIZATION REQUIREMENT
    summary: {
      context: "Nghị quyết số 12/NQ-HĐND được ban hành trong bối cảnh các khu công nghiệp trọng điểm của tỉnh đang đối mặt với sự quá tải về hạ tầng viễn thông và logistics. Nhằm duy trì tốc độ tăng trưởng GRDP mục tiêu 8.5%, tỉnh quyết định phân bổ ngân sách trung hạn để số hóa toàn diện hạ tầng hành chính công và các khu chế xuất công nghệ cao.",
      mainContent: "Chương trình tập trung vào ba trụ cột cốt lõi: Thiết lập trục dữ liệu liên thông quốc gia (LGSP) đồng bộ với hệ thống thông tin tỉnh; nâng cấp toàn bộ trạm phát sóng lên chuẩn 5G tại 04 khu công nghiệp lớn; và triển khai Trung tâm Điều hành Đô thị Thông minh (IOC) tích hợp AI để tự động phát hiện rủi ro về an ninh trật tự và ô nhiễm môi trường.",
      decisionPoints: [
        "Phê duyệt mức tổng đầu tư 1,200 tỷ VND, giải ngân theo 3 giai đoạn cụ thể từ nay đến hết năm 2030.",
        "Giao Sở Thông tin & Truyền thông chủ trì xây dựng trục liên thông dữ liệu LGSP, hoàn thành thử nghiệm trước ngày 30/12/2026.",
        "Bắt buộc áp dụng thí điểm dịch vụ công trực tuyến mức độ 4 toàn trình đối với 100% thủ tục cấp phép đầu tư FDI kể từ Quý I/2027."
      ],
      impact: "Về kinh tế, dự kiến tăng chỉ số năng lực cạnh tranh cấp tỉnh (PCI) lên top 5 cả nước, rút ngắn thời gian xử lý hồ sơ doanh nghiệp xuống còn 24 giờ. Về mặt xã hội, giảm thiểu ô nhiễm không khí tại các khu công nghiệp nhờ hệ thống cảm biến thông minh tự động báo động xử phạt hành chính."
    },

    // 2. HIGHLIGHT & EXPLAIN TERMINOLOGY REQUIREMENT (At least 10 specialized terms)
    terminology: [
      { id: "term-1", term: "LGSP", type: "Hạ tầng số", def: "Trục liên thông dữ liệu quy mô cấp Tỉnh/Bộ, giúp kết nối thông suốt các hệ thống thông tin nội bộ của các sở, ban, ngành với nhau.", page: 12, clause: "Khoản 2, Điều 4" },
      { id: "term-2", term: "GRDP", type: "Kinh tế", def: "Tổng sản phẩm trên địa bàn tỉnh, thước đo phản ánh toàn diện kết quả sản xuất kinh doanh của nền kinh tế địa phương.", page: 3, clause: "Điều 1" },
      { id: "term-3", term: "Dịch vụ công trực tuyến mức độ 4", type: "Hành chính công", def: "Mức độ dịch vụ công cho phép người dân nộp hồ sơ, thanh toán lệ phí trực tuyến và nhận kết quả qua đường bưu điện mà không cần đến cơ quan.", page: 24, clause: "Khoản 5, Điều 9" },
      { id: "term-4", term: "IOC", type: "Công nghệ", def: "Trung tâm Giám sát và Điều hành Đô thị Thông minh, đóng vai trò như bộ não số của toàn tỉnh để tiếp nhận thông tin thời gian thực.", page: 15, clause: "Khoản 1, Điều 5" },
      { id: "term-5", term: "PCI", type: "Kinh tế", def: "Chỉ số năng lực cạnh tranh cấp tỉnh, đánh giá chất lượng điều hành kinh tế, mức độ thuận lợi của môi trường kinh doanh giữa các tỉnh thành.", page: 8, clause: "Khoản 3, Điều 2" },
      { id: "term-6", term: "Văn bản quy phạm pháp luật", type: "Pháp lý", def: "Văn bản chứa đựng các quy tắc xử sự chung, do cơ quan nhà nước có thẩm quyền ban hành theo trình tự luật định.", page: 1, clause: "Lời nói đầu" },
      { id: "term-7", term: "Kế hoạch đầu tư công trung hạn", type: "Tài chính", def: "Kế hoạch phân bổ ngân sách nhà nước cho các dự án xây dựng hạ tầng kỹ thuật kéo dài trong thời gian 5 năm.", page: 18, clause: "Điều 7" },
      { id: "term-8", term: "Liên thông ngang-dọc", type: "Hành chính", def: "Khả năng trao đổi dữ liệu mượt mà giữa các cơ quan cùng cấp (ngang) và giữa trung ương với địa phương (dọc).", page: 14, clause: "Khoản 4, Điều 4" },
      { id: "term-9", term: "Thủ tục hành chính toàn trình", type: "Hành chính công", def: "Quy trình giải quyết hồ sơ từ khâu tiếp nhận đến khâu trả kết quả hoàn toàn bằng phương thức điện tử.", page: 26, clause: "Khoản 7, Điều 10" },
      { id: "term-10", term: "Trạm BTS 5G", type: "Hạ tầng số", def: "Trạm thu phát sóng di dộng thế hệ thứ 5, cung cấp kết nối băng thông rộng siêu tốc phục vụ sản xuất thông minh.", page: 32, clause: "Khoản 1, Điều 14" }
    ],

    // 3. SUGGESTED QUESTIONS REQUIREMENT (At least 5 critical thinking questions)
    suggestedQuestions: [
      {
        id: "q-1",
        question: "Tổng mức đầu tư hạ tầng số 1,200 tỷ đồng được phân bổ lấy từ nguồn ngân sách địa phương hay Trung ương, và phương án bù đắp thâm hụt tài khóa nếu chậm giải ngân là gì?",
        focus: "Tài chính & Ngân sách",
        rationale: "Câu hỏi này giúp kiểm tra sự an toàn của dòng tiền dự án, tránh phát sinh nợ công địa phương ngoài kế hoạch."
      },
      {
        id: "q-2",
        question: "Lộ trình thiết lập trục dữ liệu liên thông LGSP yêu cầu hoàn thành trong năm 2026. Các sở ngành đã chuẩn bị nhân sự kỹ thuật để tiếp quản hạ tầng hay chưa?",
        focus: "Năng lực Vận hành",
        rationale: "Đảm bảo hệ thống không bị bỏ hoang hoặc gặp lỗ hổng bảo mật sau khi đơn vị thầu bàn giao."
      },
      {
        id: "q-3",
        question: "Khi triển khai giám sát IOC bằng camera AI, phương án bảo mật thông tin cá nhân của người dân và phòng chống rò rỉ dữ liệu nhạy cảm ra máy chủ ngoài nước là gì?",
        focus: "An toàn Thông tin",
        rationale: "Tránh các vụ việc tranh chấp pháp lý hoặc scandal liên quan đến quyền riêng tư cá nhân."
      },
      {
        id: "q-4",
        question: "Chỉ số PCI mục tiêu đạt Top 5 cả nước. Những rào cản hành chính cụ thể nào tại tỉnh đang kéo tụt điểm số này và giải pháp gỡ nghẽn đã có trong nghị quyết chưa?",
        focus: "Cải cách Thể chế",
        rationale: "Buộc cơ quan soạn thảo phải đối diện trực tiếp với những ách tắc nội bộ thay vì báo cáo hình thức."
      },
      {
        id: "q-5",
        question: "Tại Khoản 5, Điều 9 quy định bắt buộc 100% hồ sơ FDI nộp trực tuyến mức độ 4. Có phương án hỗ trợ dự phòng nào cho các nhà đầu tư nước ngoài gặp trục trặc ngôn ngữ trên hệ thống không?",
        focus: "Hỗ trợ Đầu tư",
        rationale: "Đảm bảo quy định mới không vô tình biến thành một rào cản hành chính mới gây khó dễ cho dòng vốn FDI."
      }
    ],

    // 4. DOCUMENT-GROUNDED Q&A ENGINE DATABASE
    qaKnowledge: [
      {
        keywords: ["kinh phí", "ngân sách", "bao nhiêu tiền", "tiền"],
        answer: "Tổng ngân sách phân bổ cho Nghị quyết số 12/NQ-HĐND là **1,200 tỷ VND**.",
        citation: "Trang 18, Khoản 1, Điều 7: Kế hoạch đầu tư công trung hạn"
      },
      {
        keywords: ["thời gian", "khi nào xong", "lgsp", "trục dữ liệu", "hoàn thành"],
        answer: "Trục liên thông dữ liệu LGSP cấp tỉnh bắt buộc phải hoàn thành thử nghiệm và vận hành thực tế trước ngày **30/12/2026**.",
        citation: "Trang 12, Khoản 3, Điều 4: Tiến độ hạ tầng công nghệ thông tin trọng điểm"
      },
      {
        keywords: ["fdi", "đầu tư", "nước ngoài", "hồ sơ"],
        answer: "Kể từ Quý I/2027, toàn tỉnh bắt buộc áp dụng thí điểm quy trình nộp hồ sơ đăng ký đầu tư và cấp phép hoạt động trực tuyến mức độ 4 đối với **100% doanh nghiệp có vốn đầu tư nước ngoài (FDI)**.",
        citation: "Trang 24, Khoản 5, Điều 9: Phương thức số hóa thủ tục hành chính liên ngành"
      },
      {
        keywords: ["an ninh", "camera", "ioc", "bảo mật", "giám sát"],
        answer: "Trung tâm Giám sát Điều hành Đô thị Thông minh (IOC) sẽ ứng dụng công nghệ phân tích thị giác máy tính AI để nhận diện các bất thường về giao thông, tập trung đông người trái phép và giám sát các điểm xả thải trái phép tại khu công nghiệp.",
        citation: "Trang 15, Khoản 2, Điều 5: Cấu trúc hạ tầng cảm biến và trung tâm thông tin số"
      }
    ],

    // MAP COORDINATES FOR INTEGRATED DEMO
    mapLocations: [
      { id: 1, lat: 10.762622, lng: 106.660172, tag: "TRUNG TÂM IOC", title: "Trụ sở điều hành Trung tâm IOC Tỉnh", description: "Vị trí lắp đặt siêu máy chủ phân tích hình ảnh camera an ninh." },
      { id: 2, lat: 10.823091, lng: 106.629664, tag: "KCN SỐ HÓA", title: "Khu Công Nghiệp VSIP", description: "Khu vực thí điểm lắp đặt trạm phát sóng 5G và cảm biến kiểm soát khí thải tự động." }
    ]
  }
};