<#
.SYNOPSIS
PowerShell runner for standalone skill repository sls-churn-risk-early-warning.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal', 'Playbook')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sls-churn-risk-early-warning'
)

$ErrorActionPreference = 'Stop'
$SkillId = '195'
$SkillSlug = 'sls-churn-risk-early-warning'
$RepoUrl = 'https://github.com/vbc-official/sls-churn-risk-early-warning.git'

$RequiredInputs = @(
    @{ Field = 'Dữ liệu lịch sử rời bỏ'; Detail = 'Danh sách khách hàng đã hủy/ngừng mua trong 6-12 tháng qua kèm nguyên nhân và các dấu hiệu trước khi nghỉ.' },
    @{ Field = 'Chỉ số sử dụng sản phẩm/mua hàng'; Detail = 'Tần suất đăng nhập/mua lại, số lượng người dùng hoạt động, mức tiêu thụ dịch vụ.' },
    @{ Field = 'Dữ liệu tương tác CSKH'; Detail = 'Số lượng ticket lỗi P1/P2 gần đây, điểm CSAT/NPS, việc tham dự họp định kỳ.' },
    @{ Field = 'Chính sách giữ chân được phép'; Detail = 'Các phương án hỗ trợ: đào tạo lại miễn phí, hạ gói tạm thời (Pause/Downgrade), ưu đãi gia hạn.' }
)
$Checklist = @(
    'Mô hình chấm điểm Customer Health Score (0-100 điểm) kèm ngưỡng Xanh/Vàng/Đỏ.',
    'Danh sách 5-7 Tín hiệu cảnh báo sớm (Early Warning Signals) cần theo dõi trên CRM.',
    'Bộ Kịch bản giữ chân (Save Playbook) phân theo 4 nhóm nguyên nhân rời bỏ.',
    'Mẫu câu hỏi Phỏng vấn rời bỏ (Exit Survey) và Báo cáo phân tích Churn định kỳ.'
)

$WorkflowSteps = @(
    @{ Step = 'Xác định các Tín hiệu cảnh báo sớm (Early Warning Signals)'; Actions = @('Liệt kê 5-7 dấu hiệu định lượng báo hiệu nguy cơ rời bỏ (ví dụ: mức sử dụng giảm > 30% so với tháng trước, người ủng hộ chính nghỉ việc, có >= 2 ticket lỗi chưa xong, điểm NPS <= 6).', 'Phân biệt rõ dấu hiệu chủ động (khách phàn nàn) và dấu hiệu thầm lặng (khách ngừng tương tác hoàn toàn).') },
    @{ Step = 'Thiết kế Bảng điểm Sức khỏe khách hàng (Health Score 0-100)'; Actions = @('Gán trọng số cho các nhóm chỉ số: Mức độ sử dụng/Mua lại (40%), Kết quả đạt được/ROI (25%), Mức độ hài lòng CSAT/Ticket (20%), Gắn kết quan hệ/Thanh toán (15%).', 'Phân ngưỡng 3 vùng: Xanh (75-100 điểm - Khỏe mạnh), Vàng (50-74 điểm - Cần theo dõi), Đỏ (< 50 điểm - Nguy cơ cao).') },
    @{ Step = 'Kích hoạt quy trình can thiệp tự động khi chuyển Vàng/Đỏ'; Actions = @('Cài đặt cảnh báo trên CRM gửi tới CSM/AM ngay khi khách hàng rớt xuống vùng Vàng hoặc Đỏ.', 'Thực hiện cuộc gọi kiểm tra sức khỏe (Health Check Call) trong vòng 48 giờ với thái độ hỗ trợ, không hỏi thẳng ''Anh/chị có định hủy không?''.') },
    @{ Step = 'Triển khai Kịch bản giữ chân (Save Playbook) theo từng nguyên nhân'; Actions = @('Nếu do chưa biết dùng/chưa thấy hiệu quả: Cử chuyên gia đào tạo lại 1-1 và thiết lập mục tiêu ngắn hạn 14 ngày.', 'Nếu do khó khăn tài chính tạm thời: Đề xuất hạ cấp gói (Downgrade) hoặc tạm bảo lưu (Pause) thay vì để khách rời bỏ hoàn toàn.') },
    @{ Step = 'Phỏng vấn rời bỏ (Exit Interview) và cập nhật mô hình'; Actions = @('Nếu khách vẫn quyết định dừng hợp tác, thực hiện khảo sát/phỏng vấn ngắn 5 phút để lấy nguyên nhân thật sự (giá, sản phẩm, dịch vụ hay đối thủ).', 'Tổng hợp báo cáo Churn hàng tháng cho Ban lãnh đạo để cải tiến sản phẩm và quy trình bán hàng.') }
)
$Rules = @(
    'Công thức Tỷ lệ rời bỏ hàng tháng (Monthly Churn Rate) = (Số khách hàng rời bỏ trong tháng / Tổng số khách hàng đầu tháng) x 100%.',
    'Nguyên tắc giữ chân thông minh: Chỉ tung ưu đãi giảm giá giữ chân như giải pháp cuối cùng; ưu tiên hàng đầu là khôi phục giá trị sử dụng sản phẩm.',
    'Quy tắc phân biệt Rời bỏ có thể cứu vs Không thể cứu: Nếu khách phá sản hoặc đóng cửa mảng kinh doanh, chấp nhận lịch sự và giữ quan hệ cho tương lai.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Hệ thống cảnh báo sớm nguy cơ rời bỏ (Churn) và kịch bản giữ chân'
            Category = 'Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Playbook' {
        Write-Output "Playbook for $SkillSlug ($SkillId)"
        for ($i = 0; $i -lt $WorkflowSteps.Count; $i++) {
            Write-Output ("{0}. {1}" -f ($i + 1), $WorkflowSteps[$i].Step)
            foreach ($act in $WorkflowSteps[$i].Actions) { Write-Output "   - $act" }
        }
        Write-Output "Rules:"
        foreach ($r in $Rules) { Write-Output "  * $r" }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
