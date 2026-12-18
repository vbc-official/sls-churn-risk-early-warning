---
name: sls-churn-risk-early-warning
description: >-
  Kích hoạt khi: Doanh nghiệp chỉ phát hiện khách hàng rời bỏ khi họ gọi điện báo hủy hợp đồng hoặc không mua lại trong thời gian dài, lúc đó đã quá muộn để cứu vãn. Xây dựng mô hình Điểm sức khỏe khách hàng (Customer Health Score), bộ chỉ báo cảnh báo sớm nguy cơ rời bỏ (Early Warning Signals) và kịch bản can thiệp giữ chân (Save Playbook) trước khi khách hàng quyết định hủy hợp đồng hoặc ngừng mua hàng. Đầu ra: Mô hình chấm điểm Customer Health Score (0-100 điểm) kèm ngưỡng Xanh/Vàng/Đỏ.
---

# Hệ thống cảnh báo sớm nguy cơ rời bỏ (Churn) và kịch bản giữ chân

> **Nhóm chuyên môn:** Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng | **Repository:** `vbc-official/sls-churn-risk-early-warning`

## 1. Khi nào kích hoạt
- Doanh nghiệp chỉ phát hiện khách hàng rời bỏ khi họ gọi điện báo hủy hợp đồng hoặc không mua lại trong thời gian dài, lúc đó đã quá muộn để cứu vãn.
- Tỷ lệ rời bỏ khách hàng (Churn Rate) hàng tháng/hàng quý cao làm triệt tiêu nỗ lực bán mới của đội Sales.
- Đội CSKH cần công cụ định lượng để biết ưu tiên chăm sóc nhóm khách hàng nào đang có dấu hiệu 'nguội lạnh' trước.

## 2. Căn cứ pháp lý & Chuẩn nghiệp vụ
- Mô hình Customer Health Score (Đèn xanh - Đèn vàng - Đèn đỏ) dựa trên tần suất sử dụng, mức độ gắn kết, lịch sử ticket và thanh toán.
- Chỉ số Logo Churn Rate và Revenue Churn Rate (Gross/Net Churn).
- Quy trình Save Playbook (Chẩn đoán nguyên nhân -> Tái thiết lập giá trị -> Đề xuất phương án giữ chân hợp lý).

## 3. Dữ liệu đầu vào cần thu thập
| Thông tin cần có | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Dữ liệu lịch sử rời bỏ** | Danh sách khách hàng đã hủy/ngừng mua trong 6-12 tháng qua kèm nguyên nhân và các dấu hiệu trước khi nghỉ. |
| **Chỉ số sử dụng sản phẩm/mua hàng** | Tần suất đăng nhập/mua lại, số lượng người dùng hoạt động, mức tiêu thụ dịch vụ. |
| **Dữ liệu tương tác CSKH** | Số lượng ticket lỗi P1/P2 gần đây, điểm CSAT/NPS, việc tham dự họp định kỳ. |
| **Chính sách giữ chân được phép** | Các phương án hỗ trợ: đào tạo lại miễn phí, hạ gói tạm thời (Pause/Downgrade), ưu đãi gia hạn. |

## 4. Quy trình thực hiện từng bước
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

## 5. Công thức & Quy tắc kiểm soát
- Công thức Tỷ lệ rời bỏ hàng tháng (Monthly Churn Rate) = (Số khách hàng rời bỏ trong tháng / Tổng số khách hàng đầu tháng) x 100%.
- Nguyên tắc giữ chân thông minh: Chỉ tung ưu đãi giảm giá giữ chân như giải pháp cuối cùng; ưu tiên hàng đầu là khôi phục giá trị sử dụng sản phẩm.
- Quy tắc phân biệt Rời bỏ có thể cứu vs Không thể cứu: Nếu khách phá sản hoặc đóng cửa mảng kinh doanh, chấp nhận lịch sự và giữ quan hệ cho tương lai.

## 6. Lỗi thường gặp & Checklist nghiệm thu
### Lỗi thực tế cần tránh
- [!] Chờ đến khi khách hàng gửi email xin hủy hợp đồng mới cuống cuồng giảm giá 30-50% để níu kéo.
- [!] Xây dựng công thức Health Score quá phức tạp với 20 biến số nhưng hệ thống không đo lường tự động được.
- [!] Đổ lỗi hoàn toàn cho đội CSKH khi Churn tăng, mà không nhìn lại việc Sales ban đầu đã bán sai kỳ vọng cho khách hàng Anti-ICP.

### Checklist đầu ra bắt buộc
- [ ] Mô hình chấm điểm Customer Health Score (0-100 điểm) kèm ngưỡng Xanh/Vàng/Đỏ.
- [ ] Danh sách 5-7 Tín hiệu cảnh báo sớm (Early Warning Signals) cần theo dõi trên CRM.
- [ ] Bộ Kịch bản giữ chân (Save Playbook) phân theo 4 nhóm nguyên nhân rời bỏ.
- [ ] Mẫu câu hỏi Phỏng vấn rời bỏ (Exit Survey) và Báo cáo phân tích Churn định kỳ.
