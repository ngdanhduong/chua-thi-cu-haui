---
course_id: 339
course_title: "HaUI - Kinh tế lượng"
section_id: 10741
section_title: "Bài 2: Mô hình hồi quy 2 biến"
lesson_id: 11167
title: "Lý thuyết trọng tâm"
source_url: "https://www.onthiez.com/bai-tap/hoc-ly-thuyet.11167"
---
## **1. Các mô hình và hàm hồi quy**

-

**Mô hình hồi quy tổng thể (PRM):** \(Y_i = \beta_1 + \beta_2 X_{2i} + \beta_3 X_{3i} + u_i\)

-

**Hàm hồi quy tổng thể (PRF):** \(E(Y/X_{2i}, X_{3i}) = \beta_1 + \beta_2 X_{2i} + \beta_3 X_{3i}\)

-

**Mô hình hồi quy mẫu (SRM):** \(Y_i = \hat{\beta}_1 + \hat{\beta}_2 X_{2i} + \hat{\beta}_3 X_{3i} + e_i\)

-

**Hàm hồi quy mẫu (SRF):** \(\hat{Y}_i = \hat{\beta}_1 + \hat{\beta}_2 X_{2i} + \hat{\beta}_3 X_{3i}\)

##

## Ý nghĩa các hệ số

-

**\(\beta_1\):** Là hệ số chặn trên tổng thể, cho biết giá trị trung bình của biến phụ thuộc \(Y\) khi các biến độc lập bằng \(0\) đơn vị.

-

**\(\beta_2\):** Là hệ số góc riêng phần gắn với biến độc lập \(X_2\). Cho biết nếu biến độc lập \(X_2\) tăng (hoặc giảm) 1 đơn vị, còn các yếu tố khác không đổi thì giá trị trung bình của biến phụ thuộc \(Y\) cùng tăng (hoặc giảm) \(\beta_2\) đơn vị.

-

**\(\beta_3\):** Hệ số góc riêng phần gắn với biến độc lập \(X_3\). Cho biết nếu biến độc lập \(X_3\) tăng (hoặc giảm) 1 đơn vị, còn các yếu tố khác không đổi thì giá trị trung bình của biến phụ thuộc \(Y\) cùng tăng (hoặc giảm) \(\beta_3\) đơn vị.

-

**Mối quan hệ:**

  -

\(\beta_2 > 0\) (hoặc \(\beta_3 > 0\)) \(\rightarrow\) \(Y\) và \(X_2\) (hoặc \(X_3\)) có quan hệ cùng chiều.

  -

\(\beta_2 < 0\) (hoặc \(\beta_3 < 0\)) \(\rightarrow\) \(Y\) và \(X_2\) (hoặc \(X_3\)) có quan hệ ngược chiều.

---

##

## **2. Các công thức tính toán**

-

\(TSS = ESS + RSS\)

-

\(\sum_{i=1}^n y_i^2 = \sum_{i=1}^n \hat{y}_i^2 + \sum_{i=1}^n e_i^2\)

-

\(TSS = (n-1) \cdot (SD(Y))^2\)

-

\(ESS = (\hat{\beta}_2)^2 \cdot \sum_{i=1}^n x_i^2\)

-

\(RSS = (n-k) \cdot \hat{\sigma}^2\)

### Phương sai và Độ lệch chuẩn

-

**Phương sai của sai số ngẫu nhiên (SSNN):** \(var(u_i) = \sigma^2\)

-

\(\hat{\sigma}^2 = \frac{RSS}{n-k}\)

-

\(\sigma = \hat{\sigma} = \sqrt{\frac{RSS}{n-k}}\) : Độ lệch chuẩn của hàm hồi quy (HHQ)

-

\(SE(\hat{Y}) = SD(\hat{Y}) = \frac{\sqrt{TSS}}{\sqrt{n-1}}\) : Độ lệch chuẩn của biến phụ thuộc

### Hệ số xác định

-

**Hệ số xác định bội (\(R^2\)):** \(R^2 = \frac{ESS}{TSS} = 1 - \frac{RSS}{TSS} = 1 - (1 - \bar{R}^2) \cdot \frac{n-k}{n-1}\)

  -

*Ý nghĩa:* Cho biết các biến độc lập \(X_2, X_3\) giải thích được bao nhiêu % sự biến động của biến phụ thuộc, còn lại \(100 - R^2 (\%)\) là do các yếu tố khác tác động.

-

**Hệ số xác định có hiệu chỉnh (\(\bar{R}^2\)):** \(\bar{R}^2 = 1 - (1 - R^2) \cdot \frac{n-1}{n-k}\)
