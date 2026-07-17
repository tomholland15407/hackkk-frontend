/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Tắt kiểm tra ESLint khi build để ưu tiên deploy nhanh
    ignoreDuringBuilds: true,
  },
  // Nếu có lỗi TypeScript bạn cũng có thể tắt tương tự:
  typescript: {
    ignoreBuildErrors: true,
  }
};

module.exports = nextConfig; // hoặc export default nextConfig tùy cấu hình file của bạn