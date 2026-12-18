import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "195",
  "slug": "sls-churn-risk-early-warning",
  "title": "Hệ thống cảnh báo sớm nguy cơ rời bỏ (Churn) và kịch bản giữ chân",
  "description": "Xây dựng mô hình Điểm sức khỏe khách hàng (Customer Health Score), bộ chỉ báo cảnh báo sớm nguy cơ rời bỏ (Early Warning Signals) và kịch bản can thiệp giữ chân (Save Playbook) trước khi khách hàng quyết định hủy hợp đồng hoặc ngừng mua hàng.",
  "category": "Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Dữ liệu lịch sử rời bỏ",
      "detail": "Danh sách khách hàng đã hủy/ngừng mua trong 6-12 tháng qua kèm nguyên nhân và các dấu hiệu trước khi nghỉ."
    },
    {
      "field": "Chỉ số sử dụng sản phẩm/mua hàng",
      "detail": "Tần suất đăng nhập/mua lại, số lượng người dùng hoạt động, mức tiêu thụ dịch vụ."
    },
    {
      "field": "Dữ liệu tương tác CSKH",
      "detail": "Số lượng ticket lỗi P1/P2 gần đây, điểm CSAT/NPS, việc tham dự họp định kỳ."
    },
    {
      "field": "Chính sách giữ chân được phép",
      "detail": "Các phương án hỗ trợ: đào tạo lại miễn phí, hạ gói tạm thời (Pause/Downgrade), ưu đãi gia hạn."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xác định các Tín hiệu cảnh báo sớm (Early Warning Signals)",
      "actions": [
        "Liệt kê 5-7 dấu hiệu định lượng báo hiệu nguy cơ rời bỏ (ví dụ: mức sử dụng giảm > 30% so với tháng trước, người ủng hộ chính nghỉ việc, có >= 2 ticket lỗi chưa xong, điểm NPS <= 6).",
        "Phân biệt rõ dấu hiệu chủ động (khách phàn nàn) và dấu hiệu thầm lặng (khách ngừng tương tác hoàn toàn)."
      ]
    },
    {
      "stepTitle": "Thiết kế Bảng điểm Sức khỏe khách hàng (Health Score 0-100)",
      "actions": [
        "Gán trọng số cho các nhóm chỉ số: Mức độ sử dụng/Mua lại (40%), Kết quả đạt được/ROI (25%), Mức độ hài lòng CSAT/Ticket (20%), Gắn kết quan hệ/Thanh toán (15%).",
        "Phân ngưỡng 3 vùng: Xanh (75-100 điểm - Khỏe mạnh), Vàng (50-74 điểm - Cần theo dõi), Đỏ (< 50 điểm - Nguy cơ cao)."
      ]
    },
    {
      "stepTitle": "Kích hoạt quy trình can thiệp tự động khi chuyển Vàng/Đỏ",
      "actions": [
        "Cài đặt cảnh báo trên CRM gửi tới CSM/AM ngay khi khách hàng rớt xuống vùng Vàng hoặc Đỏ.",
        "Thực hiện cuộc gọi kiểm tra sức khỏe (Health Check Call) trong vòng 48 giờ với thái độ hỗ trợ, không hỏi thẳng 'Anh/chị có định hủy không?'."
      ]
    },
    {
      "stepTitle": "Triển khai Kịch bản giữ chân (Save Playbook) theo từng nguyên nhân",
      "actions": [
        "Nếu do chưa biết dùng/chưa thấy hiệu quả: Cử chuyên gia đào tạo lại 1-1 và thiết lập mục tiêu ngắn hạn 14 ngày.",
        "Nếu do khó khăn tài chính tạm thời: Đề xuất hạ cấp gói (Downgrade) hoặc tạm bảo lưu (Pause) thay vì để khách rời bỏ hoàn toàn."
      ]
    },
    {
      "stepTitle": "Phỏng vấn rời bỏ (Exit Interview) và cập nhật mô hình",
      "actions": [
        "Nếu khách vẫn quyết định dừng hợp tác, thực hiện khảo sát/phỏng vấn ngắn 5 phút để lấy nguyên nhân thật sự (giá, sản phẩm, dịch vụ hay đối thủ).",
        "Tổng hợp báo cáo Churn hàng tháng cho Ban lãnh đạo để cải tiến sản phẩm và quy trình bán hàng."
      ]
    }
  ],
  "rules": [
    "Công thức Tỷ lệ rời bỏ hàng tháng (Monthly Churn Rate) = (Số khách hàng rời bỏ trong tháng / Tổng số khách hàng đầu tháng) x 100%.",
    "Nguyên tắc giữ chân thông minh: Chỉ tung ưu đãi giảm giá giữ chân như giải pháp cuối cùng; ưu tiên hàng đầu là khôi phục giá trị sử dụng sản phẩm.",
    "Quy tắc phân biệt Rời bỏ có thể cứu vs Không thể cứu: Nếu khách phá sản hoặc đóng cửa mảng kinh doanh, chấp nhận lịch sự và giữ quan hệ cho tương lai."
  ],
  "pitfalls": [
    "Chờ đến khi khách hàng gửi email xin hủy hợp đồng mới cuống cuồng giảm giá 30-50% để níu kéo.",
    "Xây dựng công thức Health Score quá phức tạp với 20 biến số nhưng hệ thống không đo lường tự động được.",
    "Đổ lỗi hoàn toàn cho đội CSKH khi Churn tăng, mà không nhìn lại việc Sales ban đầu đã bán sai kỳ vọng cho khách hàng Anti-ICP."
  ],
  "checklist": [
    "Mô hình chấm điểm Customer Health Score (0-100 điểm) kèm ngưỡng Xanh/Vàng/Đỏ.",
    "Danh sách 5-7 Tín hiệu cảnh báo sớm (Early Warning Signals) cần theo dõi trên CRM.",
    "Bộ Kịch bản giữ chân (Save Playbook) phân theo 4 nhóm nguyên nhân rời bỏ.",
    "Mẫu câu hỏi Phỏng vấn rời bỏ (Exit Survey) và Báo cáo phân tích Churn định kỳ."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
