# Hướng dẫn Xây dựng Chatbot Trường học Tối ưu Chi phí (RAG Architecture)

Tài liệu này hướng dẫn cách xây dựng một hệ thống chatbot thông minh cho trường học, có khả năng đọc hiểu hàng nghìn trang tài liệu với chi phí vận hành cực thấp hoặc miễn phí.

---

## 1. Lựa chọn Công nghệ (Stack "Ngon Bổ Rẻ")

| Thành phần | Công cụ đề xuất | Lý do tối ưu chi phí |
| :--- | :--- | :--- |
| **LLM (Trí tuệ nhân tạo)** | **Gemini 1.5 Flash** | Gói miễn phí rộng, giá rẻ nhất hiện nay. |
| **Backend & Database** | **Supabase** | Tích hợp sẵn Auth, Database và **pgvector** (cho RAG) trong một gói miễn phí. |
| **Hosting Frontend** | **Vercel** | Miễn phí, tích hợp cực tốt với Supabase. |

---

## 2. Quy trình Xử lý Dữ liệu (Data Pipeline)

Để chatbot trả lời chính xác dữ liệu của trường, hãy làm theo các bước sau trong Dify:

### Bước 1: Chuẩn bị tri thức (Knowledge Base)
1. Gom dữ liệu vào các folder: `Tuyen-sinh`, `Hoc-phi`, `Quy-che-dao-tao`.
2. Chuyển đổi các bảng biểu phức tạp (ví dụ: Lịch học, Bảng điểm) sang định dạng **Markdown** để AI hiểu cấu trúc hàng/cột tốt hơn.

### Bước 2: Cắt nhỏ (Chunking) & Nhúng (Embedding)
1. Sử dụng tính năng **Automatic Chunking** của Dify.
2. Thiết lập `Segment length` khoảng 500-800 ký tự.
3. Chọn mô hình Embedding: `text-embedding-3-small` (OpenAI - cực rẻ) hoặc dùng các mô hình miễn phí trên HuggingFace tích hợp sẵn trong Dify.

---

## 3. Tối ưu hóa Prompt (Instruction Tuning)

Để tiết kiệm Token (giảm chi phí), hãy viết System Prompt ngắn gọn và súc tích:

```text
Bạn là trợ lý ảo chính thức của trường [Tên Trường]. 
Nhiệm vụ: Chỉ trả lời dựa trên thông tin được cung cấp trong "Knowledge Base".
Nguyên tắc: 
1. Nếu không tìm thấy thông tin, hãy hướng dẫn khách hàng gọi hotline [Số điện thoại].
2. Luôn trả lời lịch sự, xưng hô "Em/Mình" và "Bạn".
3. Trả lời ngắn gọn, sử dụng gạch đầu dòng cho các danh sách.
```

---

## 4. Tích hợp với Supabase (Dành cho bản Chuyên nghiệp)

Nếu bạn muốn quản lý tài khoản học sinh và lưu lịch sử chat, hãy dùng Supabase:

### Bước 1: Thiết lập pgvector
Trong giao diện SQL của Supabase, chạy lệnh:
```sql
create extension vector;
create table documents (
  id bigserial primary key,
  content text,
  metadata jsonb,
  embedding vector(1536) -- Khớp với kích thước của OpenAI embedding
);
```

### Bước 2: Edge Functions (Bảo mật API)
Viết một hàm Edge Function để nhận câu hỏi từ Chat Widget, sau đó:
1. Gọi Embedding API để chuyển câu hỏi sang vector.
2. Tìm kiếm nội dung liên quan trong bảng `documents`.
3. Gửi nội dung đó sang Gemini/Groq và trả kết quả về cho Widget.

---

## 5. Ước tính Chi phí (Monthly)

*   **Dưới 1000 khách/tháng**: 0 VNĐ (Sử dụng hoàn toàn các gói Free Tier).
*   **Từ 1000 - 10.000 khách/tháng**: Khoảng 50.000 - 200.000 VNĐ (Chủ yếu trả phí cho API Gemini Flash vì nó rất rẻ).

---
*Tài liệu được tạo bởi Antigravity AI - Hỗ trợ xây dựng Chatbot Trường học hiệu quả.*
