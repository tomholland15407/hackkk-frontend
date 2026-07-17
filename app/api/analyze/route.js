// app/api/analyze/route.js
import { NextResponse } from 'next/server';
import { GOV_DOCUMENTS } from '@/utils/mockData';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json(
        { error: "Vui lòng chọn tài liệu cần tải lên." },
        { status: 400 }
      );
    }

    const fileName = file.name.toLowerCase();
    const isSupported = fileName.endsWith('.pdf') || fileName.endsWith('.docx') || fileName.endsWith('.doc');

    if (!isSupported) {
      return NextResponse.json(
        { error: "Định dạng file không hợp lệ. Chỉ chấp nhận tệp tin PDF hoặc Word." },
        { status: 400 }
      );
    }

    // SIMULATING PIPELINE EXECUTION TIME
    // High-density ingestion pipeline: Chunking -> Vector DB Upload -> Summary generation
    await new Promise((resolve) => setTimeout(resolve, 1800));

    // Return the high-quality resolution mock database
    return NextResponse.json({
      success: true,
      message: "Phân tích tài liệu thành công!",
      documentName: file.name,
      fileSize: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      data: GOV_DOCUMENTS.smart_city_resolution
    });

  } catch (error) {
    return NextResponse.json(
      { error: "Quá trình phân tích tài liệu bị gián đoạn. Lỗi: " + error.message },
      { status: 500 }
    );
  }
}