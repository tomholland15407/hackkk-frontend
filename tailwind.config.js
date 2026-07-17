// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Nền tối sâu thẳm chuẩn Sci-Fi
        darkBg: "#060913",
        darkCard: "#0D111C",
        darkBorder: "rgba(255, 255, 255, 0.06)",

        // TÔNG MÀU CHỦ ĐỀ (Dễ dàng thay đổi trong 5 giây)
        accent: {
          primary: "#6366F1",   // Đổi thành màu xanh Indigo (mặc định)
          secondary: "#10B981", // Màu xanh lục bổ trợ (Eco/ESG/Y tế)
          warning: "#F59E0B",   // Màu vàng cảnh báo
          danger: "#EF4444",    // Màu đỏ khẩn cấp
          glow: "rgba(99, 102, 241, 0.15)" // Màu vệt sáng phía sau card
        }
      },
      backgroundImage: {
        "glass-gradient": "linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)",
        "radial-glow": "radial-gradient(circle at top, rgba(99, 102, 241, 0.12) 0%, transparent 70%)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
};
//💡 Hướng dẫn đổi màu nhanh cho Hưng vào ngày mai:
//
//Nếu đề bài là Lâm nghiệp/Môi trường (Eco/ESG): Đổi accent.primary thành #10B981 (Sắc xanh lục).
//
//Nếu đề bài là AI/Công nghệ tương lai: Giữ nguyên #6366F1 (Xanh Indigo) hoặc #8B5CF6 (Tím Neon).
//
//Nếu đề bài là Y tế/Cứu nạn khẩn cấp: Đổi accent.primary thành #EF4444 (Đỏ rực).
//
//Nếu đề bài là Tài chính/Logistics: Đổi accent.primary thành #0EA5E9 (Xanh biển công nghệ).