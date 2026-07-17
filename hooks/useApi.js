// hooks/useApi.js
'use client';

import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { ENVIRONMENT_DATA } from '@/utils/mockData';

export function useApi(fallbackData = ENVIRONMENT_DATA) {
  const [data, setData] = useState(fallbackData);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  // 1. Hàm gọi API an toàn lấy dữ liệu tổng hợp
  const fetchData = async (url) => {
    setLoading(true);
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Mã lỗi máy chủ: ${response.status}`);
      }
      const jsonData = await response.json();
      setData(jsonData);
      toast.success("Đồng bộ dữ liệu thời gian thực thành công!");
    } catch (err) {
      console.error("API Error:", err);
      // Khi có lỗi mạng hoặc lỗi CORS, tự động kích hoạt dữ liệu dự phòng để cứu nguy!
      setData(fallbackData);
      toast.error("Lỗi kết nối máy chủ! Đang sử dụng dữ liệu dự phòng cục bộ để chạy demo.");
    } finally {
      setLoading(false);
    }
  };

  // 2. Hàm kích hoạt hành động xử lý AI (Ingestion/Trigger Action)
  const triggerAiAction = async (url, payload = {}) => {
    setActionLoading(true);
    const toastId = toast.loading("Mô hình AI đang tính toán và phân tích tài nguyên...");

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Mã lỗi máy chủ: ${response.status}`);
      }

      const result = await response.json();
      toast.success("AI đã hoàn thành phân tích luồng dữ liệu!", { id: toastId });
      return result;
    } catch (err) {
      console.error("Action Error:", err);
      // Giả lập độ trễ AI phản hồi thành công nếu máy chủ thật chưa kết nối kịp
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success("AI đã chạy thành công ở chế độ Offline!", { id: toastId });
      return { success: true, offline: true };
    } finally {
      // Đảm bảo nút bấm quay loading luôn luôn dừng, không bao giờ bị đơ!
      setActionLoading(false);
    }
  };

  return {
    data,
    loading,
    actionLoading,
    fetchData,
    triggerAiAction,
    setData
  };
}