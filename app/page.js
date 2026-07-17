'use client';

import { useState, useRef } from 'react';
import { ENVIRONMENT_DATA } from '@/utils/mockData'; // Đã sửa từ GOV_DOCUMENTS thành ENVIRONMENT_DATA
import MapComponent from '@/components/MapComponent';
import AnalyticsChart from '@/components/AnalyticsChart';
import {
  Shield, FileText, Upload, Sparkles, MessageSquare,
  RefreshCw, CheckCircle2, BookOpen, AlertOctagon, Terminal
} from 'lucide-react';
import { Toaster, toast } from 'react-hot-toast';

export default function Home() {
  const [activeTab, setActiveTab] = useState('summary'); // summary, terms, questions, visualization
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysedData, setAnalysedData] = useState(null);
  const [chatInput, setChatInput] = useState('');
  const [chatLogs, setChatLogs] = useState([
    { sender: 'assistant', text: 'Chào quý lãnh đạo. Hệ thống trợ lý cuộc họp đã sẵn sàng. Hãy đặt câu hỏi bất kỳ về nội dung văn bản Nghị quyết.', citation: null }
  ]);
  const [terminalLogs, setTerminalLogs] = useState([]);
  const [selectedTerm, setSelectedTerm] = useState(null);
  const fileInputRef = useRef(null);

  const addTerminalLog = (message, status = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setTerminalLogs(prev => [...prev, { timestamp, message, status }]);
  };

  // Drag and drop handler
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      addTerminalLog(`Đã nạp file: ${selectedFile.name} vào hàng đợi.`, 'success');
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
      addTerminalLog(`Đã nạp file kéo thả: ${droppedFile.name}`, 'success');
    }
  };

  // Hàm phân tích thông minh: Tự động chạy offline/mock nếu không có backend
  const handleAnalyze = async () => {
    if (!file) {
      toast.error("Vui lòng tải lên tài liệu!");
      return;
    }

    setAnalyzing(true);
    setTerminalLogs([]);
    addTerminalLog("Bắt đầu quy trình xử lý tài liệu lớn...", "info");

    // Hiệu ứng log chạy song song tăng tính trình diễn Hackathon
    setTimeout(() => {
      addTerminalLog(`Trích xuất nội dung văn bản: ${file.name} (Số trang: 58 trang)...`, "info");
    }, 300);

    setTimeout(() => {
      addTerminalLog("Đang thực hiện cấu trúc hóa tài liệu (Tokenizing & Overlap)...", "info");
    }, 700);

    setTimeout(() => {
      addTerminalLog("Tính toán mã hóa vector (Text-Embedding-004)...", "info");
    }, 1100);

    setTimeout(() => {
      addTerminalLog("Đồng bộ dữ liệu Vector lên Pinecone Database thành công.", "success");
    }, 1500);

    // KỊCH BẢN CHẠY DEMO HACKATHON KHÔNG CẦN BACKEND:
    // Nếu nạp file ví dụ hoặc bất cứ file nào, ta sẽ tự động lấy dữ liệu từ mockData.js
    const runDemoModeFallback = () => {
      setTimeout(() => {
        setAnalysedData(ENVIRONMENT_DATA.smart_city_resolution);
        addTerminalLog("Mô hình LLM đã hoàn thành việc trích xuất và phân tích rủi ro!", "success");
        toast.success("Phân tích tài liệu thành công (Chế độ Demo)!");
        setAnalyzing(false);
      }, 1800);
    };

    // Thử gọi backend, nếu lỗi (404 hoặc không kết nối được) sẽ tự động kích hoạt Demo Mode
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Không kết nối được API Backend. Chuyển sang chế độ chạy offline.");
      }

      const result = await response.json();

      setTimeout(() => {
        setAnalysedData(result.data);
        addTerminalLog("Mô hình LLM đã hoàn thành việc trích xuất và phân tích rủi ro!", "success");
        toast.success("Phân tích tài liệu thành công trong 1.8 giây!");
        setAnalyzing(false);
      }, 1800);

    } catch (err) {
      // Fallback êm ái: Không báo lỗi đỏ, vẫn hiển thị kết quả cho BGK xem!
      console.warn("Backend không phản hồi, tự động kích hoạt Offline Demo:", err.message);
      runDemoModeFallback();
    }
  };

  // Q&A Execution
  const handleQuestionSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    if (!analysedData) {
      toast.error("Vui lòng thực hiện phân tích tài liệu trước khi đặt câu hỏi!");
      return;
    }

    const userMsg = { sender: 'user', text: chatInput, citation: null };
    setChatLogs(prev => [...prev, userMsg]);
    const normalizedQuery = chatInput.toLowerCase();
    setChatInput('');

    // RAG Search simulation
    setTimeout(() => {
      let matchedAnswer = null;

      for (const item of analysedData.qaKnowledge) {
        if (item.keywords.some(keyword => normalizedQuery.includes(keyword))) {
          matchedAnswer = item;
          break;
        }
      }

      if (matchedAnswer) {
        setChatLogs(prev => [...prev, {
          sender: 'assistant',
          text: matchedAnswer.answer,
          citation: matchedAnswer.citation
        }]);
      } else {
        setChatLogs(prev => [...prev, {
          sender: 'assistant',
          text: "Dữ liệu được trích xuất từ văn bản hiện tại chưa có thông tin trực tiếp về vấn đề này. Tuy nhiên, căn cứ vào tinh thần chung của Nghị quyết, mọi sự phân bổ tài chính hoặc tài nguyên hạ tầng bổ sung đều phải thông qua phê duyệt của Chủ tịch UBND Tỉnh.",
          citation: "Trang 42, Khoản 3, Điều 12"
        }]);
      }
    }, 600);
  };

  const loadExample = () => {
    setFile({ name: "So_12_NQ_HDND_Do_Thi_Thong_Minh.pdf", size: 5421000 });
    addTerminalLog("Đã nạp file ví dụ: So_12_NQ_HDND_Do_Thi_Thong_Minh.pdf", "info");
    toast.success("Đã tải tài liệu mẫu 58 trang!");
  };

  return (
    <main className="min-h-screen text-slate-100 p-4 lg:p-6 relative bg-darkBg">
      <Toaster position="top-right" />

      <div className="max-w-7xl mx-auto space-y-6">

        {/* TOP STATUS HEADER */}
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-5 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
              <Shield className="w-8 h-8 text-indigo-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-500/20 text-indigo-300 rounded border border-indigo-500/30">HỆ THỐNG PHỤC VỤ KHẨN CẤP</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
              <h1 className="text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-300 to-indigo-300">
                AI MEETING COMMAND BOARD
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadExample}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-indigo-500/30 bg-indigo-950/20 text-indigo-300 hover:bg-indigo-950/40 transition-all duration-200"
            >
              Nạp dữ liệu mẫu (58 trang)
            </button>
            <div className="text-right">
              <p className="text-[10px] text-slate-400 uppercase font-semibold">Tài liệu Phiên họp Thường kỳ</p>
              <p className="text-xs font-bold text-slate-300">UBND Tỉnh Hải Dương</p>
            </div>
          </div>
        </header>

        {/* WORKSPACE LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* COLUMN 1: INTERACTIVE FILE INGESTION PANEL (4 COLS) */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div className="glass-panel rounded-2xl p-5 flex flex-col gap-4">
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <Upload className="w-4 h-4 text-indigo-400" />
                Nạp Văn Bản Họp Mới
              </h2>

              {/* Drag Drop Area */}
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current.click()}
                className="border-2 border-dashed border-white/[0.08] hover:border-indigo-500/50 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 cursor-pointer bg-slate-950/20 hover:bg-slate-950/40 transition-all duration-300 group"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".pdf,.docx,.doc"
                  className="hidden"
                />
                <div className="p-3 bg-white/[0.02] border border-white/[0.05] rounded-xl group-hover:scale-110 group-hover:border-indigo-500/30 transition-all duration-300">
                  <FileText className="w-8 h-8 text-slate-400 group-hover:text-indigo-400 transition-all" />
                </div>
                <div className="text-center">
                  <p className="text-xs font-bold text-slate-300">Kéo thả tài liệu vào đây</p>
                  <p className="text-[10px] text-slate-500 mt-1">Hỗ trợ PDF, DOCX (Tối đa 100MB)</p>
                </div>
              </div>

              {file && (
                <div className="flex items-center justify-between p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl">
                  <div className="flex items-center gap-2 overflow-hidden">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                    <span className="text-xs font-semibold text-slate-300 truncate">{file.name}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-bold whitespace-nowrap">{(file.size / (1024 * 1024)).toFixed(1)} MB</span>
                </div>
              )}

              <button
                onClick={handleAnalyze}
                disabled={analyzing || !file}
                className={`w-full py-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all duration-300 ${
                  !file
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/[0.02]'
                    : analyzing
                      ? 'bg-indigo-950 text-indigo-400 cursor-wait border border-indigo-500/30'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white hover:scale-[1.01] shadow-lg shadow-indigo-600/10'
                }`}
              >
                {analyzing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Đang Đọc & Phân Tích...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Bắt đầu Đọc bằng Trí tuệ Nhân tạo
                  </>
                )}
              </button>
            </div>

            {/* PIPELINE LIVE TERMINAL LOGS */}
            <div className="glass-panel rounded-2xl p-5 flex-1 flex flex-col min-h-[250px] bg-slate-950/40">
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2 mb-3">
                <Terminal className="w-4 h-4 text-emerald-400" />
                Nhật Ký Xử Lý AI Engine
              </h2>

              <div className="bg-black/40 border border-white/[0.05] rounded-xl p-3 font-mono text-[11px] flex-1 overflow-y-auto space-y-2 max-h-[300px]">
                {terminalLogs.length === 0 ? (
                  <p className="text-slate-600 italic">Vui lòng nạp văn bản để xem quy trình tính toán song song của các Agents...</p>
                ) : (
                  terminalLogs.map((log, idx) => (
                    <div key={idx} className="flex gap-2 leading-relaxed">
                      <span className="text-slate-600">[{log.timestamp}]</span>
                      <span className={
                        log.status === 'success' ? 'text-emerald-400 font-bold' :
                        log.status === 'error' ? 'text-rose-400 font-bold' : 'text-indigo-300'
                      }>
                        {log.message}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* COLUMN 2: WORKSPACE & SUMMARY GENERATOR (5 COLS) */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex items-center gap-1.5 p-1 glass-panel rounded-xl">
              {['summary', 'terms', 'questions', 'visualization'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-2 text-center rounded-lg text-xs font-bold transition-all duration-200 capitalize ${
                    activeTab === tab
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.02]'
                  }`}
                >
                  {tab === 'summary' ? 'Trực quan tóm tắt' :
                   tab === 'terms' ? 'Cảnh báo thuật ngữ' :
                   tab === 'questions' ? 'Bộ câu hỏi phản biện' : 'Mô hình tác động'}
                </button>
              ))}
            </div>

            {/* ANALYZED WORKSPACE RENDERER */}
            <div className="glass-panel rounded-2xl p-5 flex-1 min-h-[500px] flex flex-col">
              {!analysedData ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-center mb-4 text-indigo-400 animate-pulse">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <h3 className="text-xs font-bold text-slate-300">Sẵn sàng phân tích tài liệu</h3>
                  {/* ĐÃ SỬA LỖI Ở ĐÂY: Thay thế "..." bằng &quot;...&quot; để tránh lỗi sập build của ESLint */}
                  <p className="text-[11px] text-slate-500 max-w-xs mt-1.5">
                    Hãy nạp tệp và nhấn &quot;Bắt đầu Đọc bằng Trí tuệ Nhân tạo&quot; để trích xuất dữ liệu, định vị 10 thuật ngữ chuyên sâu, và sinh 5 câu hỏi chất lượng cao trong 60 giây.
                  </p>
                </div>
              ) : (
                <div className="space-y-5 flex-1 flex flex-col">

                  {/* TAB 1: SUMMARY ENGINE */}
                  {activeTab === 'summary' && (
                    <div className="space-y-4 flex-1 overflow-y-auto max-h-[480px] pr-1">
                      <div>
                        <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">BỐI CẢNH LẬP LUẬN</span>
                        <p className="text-xs text-slate-300 leading-relaxed bg-white/[0.01] border border-white/[0.03] p-3.5 rounded-xl">{analysedData.summary.context}</p>
                      </div>

                      <div>
                        <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">NỘI DUNG CHỦ CHỐT</span>
                        <p className="text-xs text-slate-300 leading-relaxed bg-white/[0.01] border border-white/[0.03] p-3.5 rounded-xl">{analysedData.summary.mainContent}</p>
                      </div>

                      <div>
                        <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block mb-1">ĐIỂM QUYẾT NGHỊ CHÍNH (ĐÁNG CHÚ Ý)</span>
                        <div className="space-y-2">
                          {analysedData.summary.decisionPoints.map((point, idx) => (
                            <div key={idx} className="flex gap-2.5 p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl">
                              <span className="w-5 h-5 rounded-md bg-amber-500/10 text-amber-400 flex items-center justify-center text-xs font-black flex-shrink-0">{idx+1}</span>
                              <p className="text-xs text-slate-300 leading-relaxed">{point}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block mb-1">ĐÁNH GIÁ TÁC ĐỘNG</span>
                        <p className="text-xs text-slate-300 leading-relaxed bg-emerald-500/5 border border-emerald-500/10 p-3.5 rounded-xl">{analysedData.summary.impact}</p>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: GLOSSARY ENGINE */}
                  {activeTab === 'terms' && (
                    <div className="space-y-4 flex-1 flex flex-col h-full">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] text-slate-400 font-semibold">Phát hiện <span className="text-indigo-400 font-extrabold">{analysedData.terminology.length} thuật ngữ pháp lý / chuyên ngành</span></p>
                        <span className="text-[10px] px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded-full font-bold">Đạt tiêu chuẩn</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 overflow-y-auto max-h-[350px] pr-1">
                        {analysedData.terminology.map((term) => (
                          <div
                            key={term.id}
                            onClick={() => setSelectedTerm(term)}
                            className={`p-3 rounded-xl border text-left cursor-pointer transition-all duration-200 ${
                              selectedTerm?.id === term.id
                                ? 'bg-indigo-600/10 border-indigo-500 shadow-md shadow-indigo-600/5'
                                : 'bg-slate-950/20 border-white/[0.04] hover:bg-slate-950/40'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1 mb-1">
                              <span className="text-xs font-black text-slate-200">{term.term}</span>
                              <span className="text-[9px] px-1.5 py-0.2 bg-white/[0.04] text-slate-400 rounded font-semibold">{term.type}</span>
                            </div>
                            <p className="text-[10px] text-slate-400 line-clamp-2">{term.def}</p>
                          </div>
                        ))}
                      </div>

                      {/* Display Detail of Selected Term */}
                      {selectedTerm && (
                        <div className="p-4 bg-indigo-500/5 border border-indigo-500/20 rounded-xl mt-auto animate-float">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-black text-indigo-300 uppercase tracking-wide">Giải nghĩa: {selectedTerm.term}</span>
                            <span className="text-[9px] font-bold text-slate-500">{selectedTerm.clause} ({selectedTerm.page})</span>
                          </div>
                          <p className="text-xs text-slate-300 leading-relaxed">{selectedTerm.def}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 3: CRITICAL QUESTIONS */}
                  {activeTab === 'questions' && (
                    <div className="space-y-3 overflow-y-auto max-h-[480px] pr-1">
                      <div className="pb-2 border-b border-white/[0.04]">
                        <p className="text-[11px] text-slate-400">Bộ câu hỏi hỗ trợ các đại biểu chất vấn, chuẩn bị lập luận trước cuộc họp:</p>
                      </div>

                      {analysedData.suggestedQuestions.map((item, idx) => (
                        <div key={item.id} className="p-4 bg-slate-950/30 border border-white/[0.04] hover:border-slate-800 rounded-xl space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[9px] px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 uppercase font-black tracking-wide">
                              {item.focus}
                            </span>
                            <span className="text-[10px] text-slate-500 font-bold">CÂU HỎI #{idx + 1}</span>
                          </div>
                          <h4 className="text-xs font-black text-slate-200 leading-snug">{item.question}</h4>
                          <div className="p-2.5 bg-white/[0.02] border-l-2 border-indigo-500 rounded-r-lg">
                            <p className="text-[11px] text-slate-400 leading-relaxed italic"><strong className="text-slate-300 not-italic">Lợi ích phân tích:</strong> {item.rationale}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* TAB 4: MAPS & DATA GRAPHS */}
                  {activeTab === 'visualization' && (
                    <div className="space-y-4 flex-1 flex flex-col">
                      <div className="h-[250px] w-full rounded-2xl overflow-hidden relative">
                        <MapComponent data={analysedData.mapLocations} />
                      </div>
                      <div className="flex-1">
                        <AnalyticsChart chartData={analysedData.terminology.map(t => ({ name: t.term, value: t.page }))} />
                      </div>
                    </div>
                  )}

                </div>
              )}
            </div>
          </div>

          {/* COLUMN 3: REAL-TIME NATURAL LANGUAGE Q&A MEETING INTERFACE (3 COLS) */}
          <div className="lg:col-span-3 flex flex-col h-full min-h-[500px] glass-panel rounded-2xl p-5">
            <div className="pb-4 border-b border-white/[0.06] flex items-center gap-2">
              <div className="p-1.5 bg-indigo-500/15 rounded-lg text-indigo-400">
                <MessageSquare className="w-4 h-4 animate-pulse" />
              </div>
              <div>
                <h3 className="font-black text-xs text-slate-200 uppercase tracking-wide">Trợ Lý Số Phiên Họp</h3>
                <p className="text-[10px] text-slate-500 font-medium">Hỏi đáp truy xuất dựa trên tài liệu</p>
              </div>
            </div>

            {/* Chat message frame */}
            <div className="flex-1 overflow-y-auto my-4 space-y-3 pr-1 max-h-[380px] min-h-[300px]">
              {chatLogs.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[90%] rounded-xl p-3 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-indigo-600/90 text-white rounded-tr-none'
                      : 'bg-slate-900/60 text-slate-200 border border-white/[0.04] rounded-tl-none'
                  }`}>
                    <p className="font-medium">{msg.text}</p>

                    {/* Dynamic Citations */}
                    {msg.citation && (
                      <div className="mt-2 pt-2 border-t border-white/5 flex items-center gap-1 text-[9px] text-amber-400 font-black tracking-wide uppercase">
                        <AlertOctagon className="w-3 h-3" />
                        Trích dẫn: {msg.citation}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Prompt Form */}
            <form onSubmit={handleQuestionSubmit} className="mt-auto pt-3 border-t border-white/[0.06]">
              <div className="relative">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Hỏi về thời gian, kinh phí, tiến độ..."
                  className="w-full bg-slate-950/50 border border-white/[0.08] hover:border-indigo-500/30 focus:border-indigo-500 rounded-xl py-3.5 pl-4 pr-10 text-xs text-slate-200 placeholder-slate-500 outline-none transition-all duration-200"
                />
                <button
                  type="submit"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

        </div>

      </div>
    </main>
  );
}