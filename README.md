# Hệ thống cảnh báo sớm nguy cơ rời bỏ (Churn) và kịch bản giữ chân

> **Nhóm chuyên môn:** Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng | **Kho độc lập:** `vbc-official/sls-churn-risk-early-warning` | **Giấy phép:** MIT

Xây dựng mô hình Điểm sức khỏe khách hàng (Customer Health Score), bộ chỉ báo cảnh báo sớm nguy cơ rời bỏ (Early Warning Signals) và kịch bản can thiệp giữ chân (Save Playbook) trước khi khách hàng quyết định hủy hợp đồng hoặc ngừng mua hàng.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Hệ thống cảnh báo sớm nguy cơ rời bỏ (Churn) và kịch bản giữ chân** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp chỉ phát hiện khách hàng rời bỏ khi họ gọi điện báo hủy hợp đồng hoặc không mua lại trong thời gian dài, lúc đó đã quá muộn để cứu vãn.
- Tỷ lệ rời bỏ khách hàng (Churn Rate) hàng tháng/hàng quý cao làm triệt tiêu nỗ lực bán mới của đội Sales.
- Đội CSKH cần công cụ định lượng để biết ưu tiên chăm sóc nhóm khách hàng nào đang có dấu hiệu 'nguội lạnh' trước.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `sls-churn-risk-early-warning` để thực hiện: Hệ thống cảnh báo sớm nguy cơ rời bỏ (Churn) và kịch bản giữ chân."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Hệ thống cảnh báo sớm nguy cơ rời bỏ (Churn) và kịch bản giữ chân."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Hệ thống cảnh báo sớm nguy cơ rời bỏ (Churn) và kịch bản giữ chân."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Mô hình Customer Health Score (Đèn xanh - Đèn vàng - Đèn đỏ) dựa trên tần suất sử dụng, mức độ gắn kết, lịch sử ticket và thanh toán.
- Chỉ số Logo Churn Rate và Revenue Churn Rate (Gross/Net Churn).
- Quy trình Save Playbook (Chẩn đoán nguyên nhân -> Tái thiết lập giá trị -> Đề xuất phương án giữ chân hợp lý).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Dữ liệu lịch sử rời bỏ** | Danh sách khách hàng đã hủy/ngừng mua trong 6-12 tháng qua kèm nguyên nhân và các dấu hiệu trước khi nghỉ. |
| **Chỉ số sử dụng sản phẩm/mua hàng** | Tần suất đăng nhập/mua lại, số lượng người dùng hoạt động, mức tiêu thụ dịch vụ. |
| **Dữ liệu tương tác CSKH** | Số lượng ticket lỗi P1/P2 gần đây, điểm CSAT/NPS, việc tham dự họp định kỳ. |
| **Chính sách giữ chân được phép** | Các phương án hỗ trợ: đào tạo lại miễn phí, hạ gói tạm thời (Pause/Downgrade), ưu đãi gia hạn. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Dữ liệu lịch sử rời bỏ": "<Danh sách khách hàng đã hủy/ngừng mua trong 6-12>",
  "Chỉ số sử dụng sản phẩm/mua hàng": "<Tần suất đăng nhập/mua lại, số lượng người dùng >",
  "Dữ liệu tương tác CSKH": "<Số lượng ticket lỗi P1/P2 gần đây, điểm CSAT/NPS>",
  "Chính sách giữ chân được phép": "<Các phương án hỗ trợ: đào tạo lại miễn phí, hạ g>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Xác định các Tín hiệu cảnh báo sớm (Early Warning Signals)
  - Liệt kê 5-7 dấu hiệu định lượng báo hiệu nguy cơ rời bỏ (ví dụ: mức sử dụng giảm > 30% so với tháng trước, người ủng hộ chính nghỉ việc, có >= 2 ticket lỗi chưa xong, điểm NPS <= 6).
  - Phân biệt rõ dấu hiệu chủ động (khách phàn nàn) và dấu hiệu thầm lặng (khách ngừng tương tác hoàn toàn).

### Bước 2: Thiết kế Bảng điểm Sức khỏe khách hàng (Health Score 0-100)
  - Gán trọng số cho các nhóm chỉ số: Mức độ sử dụng/Mua lại (40%), Kết quả đạt được/ROI (25%), Mức độ hài lòng CSAT/Ticket (20%), Gắn kết quan hệ/Thanh toán (15%).
  - Phân ngưỡng 3 vùng: Xanh (75-100 điểm - Khỏe mạnh), Vàng (50-74 điểm - Cần theo dõi), Đỏ (< 50 điểm - Nguy cơ cao).

### Bước 3: Kích hoạt quy trình can thiệp tự động khi chuyển Vàng/Đỏ
  - Cài đặt cảnh báo trên CRM gửi tới CSM/AM ngay khi khách hàng rớt xuống vùng Vàng hoặc Đỏ.
  - Thực hiện cuộc gọi kiểm tra sức khỏe (Health Check Call) trong vòng 48 giờ với thái độ hỗ trợ, không hỏi thẳng 'Anh/chị có định hủy không?'.

### Bước 4: Triển khai Kịch bản giữ chân (Save Playbook) theo từng nguyên nhân
  - Nếu do chưa biết dùng/chưa thấy hiệu quả: Cử chuyên gia đào tạo lại 1-1 và thiết lập mục tiêu ngắn hạn 14 ngày.
  - Nếu do khó khăn tài chính tạm thời: Đề xuất hạ cấp gói (Downgrade) hoặc tạm bảo lưu (Pause) thay vì để khách rời bỏ hoàn toàn.

### Bước 5: Phỏng vấn rời bỏ (Exit Interview) và cập nhật mô hình
  - Nếu khách vẫn quyết định dừng hợp tác, thực hiện khảo sát/phỏng vấn ngắn 5 phút để lấy nguyên nhân thật sự (giá, sản phẩm, dịch vụ hay đối thủ).
  - Tổng hợp báo cáo Churn hàng tháng cho Ban lãnh đạo để cải tiến sản phẩm và quy trình bán hàng.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Công thức Tỷ lệ rời bỏ hàng tháng (Monthly Churn Rate) = (Số khách hàng rời bỏ trong tháng / Tổng số khách hàng đầu tháng) x 100%.
- Nguyên tắc giữ chân thông minh: Chỉ tung ưu đãi giảm giá giữ chân như giải pháp cuối cùng; ưu tiên hàng đầu là khôi phục giá trị sử dụng sản phẩm.
- Quy tắc phân biệt Rời bỏ có thể cứu vs Không thể cứu: Nếu khách phá sản hoặc đóng cửa mảng kinh doanh, chấp nhận lịch sự và giữ quan hệ cho tương lai.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Chờ đến khi khách hàng gửi email xin hủy hợp đồng mới cuống cuồng giảm giá 30-50% để níu kéo.
- [!] Xây dựng công thức Health Score quá phức tạp với 20 biến số nhưng hệ thống không đo lường tự động được.
- [!] Đổ lỗi hoàn toàn cho đội CSKH khi Churn tăng, mà không nhìn lại việc Sales ban đầu đã bán sai kỳ vọng cho khách hàng Anti-ICP.

### Checklist đầu ra bắt buộc
- [ ] Mô hình chấm điểm Customer Health Score (0-100 điểm) kèm ngưỡng Xanh/Vàng/Đỏ.
- [ ] Danh sách 5-7 Tín hiệu cảnh báo sớm (Early Warning Signals) cần theo dõi trên CRM.
- [ ] Bộ Kịch bản giữ chân (Save Playbook) phân theo 4 nhóm nguyên nhân rời bỏ.
- [ ] Mẫu câu hỏi Phỏng vấn rời bỏ (Exit Survey) và Báo cáo phân tích Churn định kỳ.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/sls-churn-risk-early-warning.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\sls-churn-risk-early-warning` (Windows) hoặc `~/.gemini/config/plugins/sls-churn-risk-early-warning` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/sls-churn-risk-early-warning/` vào `.agents/skills/sls-churn-risk-early-warning` hoặc `.claude/skills/sls-churn-risk-early-warning`.

### Cấu trúc tệp trong Repository
```text
sls-churn-risk-early-warning/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/sls-churn-risk-early-warning/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
