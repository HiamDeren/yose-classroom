# Yose Classroom

Kho kiến thức & bài tập tiếng Anh của trung tâm **Yose Home**.

Website tổng hợp kiến thức của khóa học tại trung tâm **Yose Home**: từ vựng (kèm dạng từ, phiên âm, ví dụ), cấu trúc câu, ngữ pháp, bài nói mẫu và khung tự luyện theo từng buổi.

Trang tĩnh thuần HTML/CSS/JS, **không cần build** — đẩy lên GitHub là Vercel deploy được ngay.

## Tính năng

- **Tìm từ nhanh** ở mọi trang: nhấn `/` hoặc `Ctrl/⌘ + K`. Gõ có dấu hay không dấu đều được (`tiet kiem` → *time-saving*), tìm theo từ tiếng Anh, nghĩa tiếng Việt hoặc dạng từ (`health` → *healthy lifestyle*).
- **Từ điển** (`#/tu-dien`): lọc theo **buổi**, **chủ đề**, **nhóm từ**, **loại từ**; sắp xếp A→Z / Z→A / theo buổi; nhóm theo loại từ.
- **Loại từ** có màu riêng: Danh từ, Cụm danh từ, Động từ, Cụm động từ (phrasal verb), Cụm từ với động từ, Tính từ, Trạng từ, Thành ngữ, Cụm cố định.
- **Dạng từ** (Adj / N / V / Adv) cho mỗi từ.
- **Trang buổi học** (`#/buoi/2`): từ vựng (xem theo loại từ hoặc theo nhóm chủ đề), cấu trúc câu, ngữ pháp, bài nói mẫu (bấm vào từ được tô màu để xem nghĩa, ẩn/hiện bản dịch), khung tự luyện, lưu ý.
- **Nghe phát âm** từ, câu ví dụ và cả bài mẫu (giọng Anh-Anh của trình duyệt).
- Giao diện sáng/tối, dùng tốt trên điện thoại.

## Thêm / sửa buổi học

Mỗi buổi là một file trong thư mục `data/`:

```
data/
  lesson-01.js   ← Hometown
  lesson-02.js   ← Healthy and Unhealthy Habits
  lesson-03.js   ← Describing a Trip
  lesson-04.js   ← Shopping P1
  lesson-05.js   ← Shopping P2
  lesson-06.js   ← Shopping P3 & Giving Directions
  lesson-07.js   ← Festival & Celebration
  lesson-08.js   ← No recap (không có tài liệu)
  lesson-09.js   ← Technology
  lesson-10.js   ← No recap (không có tài liệu)
  lesson-11.js   ← Job – Work – Career P1
  lesson-12.js   ← Job – Work – Career P2
  lesson-13.js   ← The Environment
  lesson-14.js   ← No recap (không có tài liệu)
  lesson-15.js   ← Describing People P1
  lesson-16.js   ← Describing People P2
  lesson-17.js   ← Movies P1
  lesson-18.js   ← Movies P2
  homework-01…18.js ← bài tập từng buổi
  _homework-template.js ← mẫu để tạo bài tập
  _template.js   ← mẫu để tạo buổi mới
```

**Thêm buổi mới (vd. Buổi 4):**

1. Sao chép `data/_template.js` thành `data/lesson-04.js` và điền nội dung (file mẫu có giải thích từng trường).
2. Mở `index.html`, thêm một dòng cạnh các buổi khác:
   ```html
   <script src="data/lesson-04.js"></script>
   ```
3. Commit và push — Vercel tự deploy lại.


Các buổi có cùng `topic` sẽ được gom chung khi lọc theo chủ đề.

## Bài tập

Mỗi buổi có phần **Bài tập** ở cuối trang: học viên điền/chọn đáp án, bấm **Kiểm tra** để xem câu nào đúng/sai, **Xem đáp án** để xem đáp án và giải thích. Bài làm được lưu tạm trên trình duyệt của từng người.

Hỗ trợ 8 dạng: nối (match), trắc nghiệm (mcq), điền từ (gap, có khung từ gợi ý / hội thoại), sửa lỗi sai (error), viết lại câu (rewrite), sắp xếp câu (order), đúng/sai (tf — có thể đổi nhãn thành TRUE / FALSE / NOT GIVEN hoặc phân loại bằng `labels`) và bài viết (writing — đếm từ, đếm từ vựng đã dùng, bài mẫu). Xem cách soạn trong `data/_homework-template.js`.

## Chạy thử trên máy

```bash
python3 -m http.server 8000
# mở http://localhost:8000
```

## Deploy lên Vercel

1. Vào [vercel.com/new](https://vercel.com/new) → **Import** repo này từ GitHub.
2. Framework Preset: **Other**. Không cần Build Command hay Output Directory.
3. Bấm **Deploy**. Mỗi lần push lên nhánh `main`, Vercel sẽ tự cập nhật.

## Theo dõi lượt truy cập (Vercel Web Analytics)

Web đã gắn sẵn Vercel Web Analytics (script `/_vercel/insights/script.js` trong `index.html`). Vì web dùng địa chỉ dạng `#/buoi/11`, lượt xem được gửi trong `assets/js/app.js` (hàm `trackView`) mỗi khi đổi trang:

- `/` – trang chủ, `/tu-dien` – từ điển, `/buoi/1`, `/buoi/2`… – từng buổi (gộp chung ở route `/buoi/[id]`).
- Tham số phụ như `?w=`, `?q=` không tính thành lượt xem mới.

Xem số liệu tại Vercel → project **yose-classroom** → tab **Analytics** (tab *Pages* xem từng buổi, *Routes* xem tổng các buổi). Chạy thử trên máy sẽ không gửi số liệu.
