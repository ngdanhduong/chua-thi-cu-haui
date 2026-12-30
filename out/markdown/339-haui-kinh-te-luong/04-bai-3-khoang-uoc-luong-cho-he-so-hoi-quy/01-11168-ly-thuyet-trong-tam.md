---
course_id: 339
course_title: "HaUI - Kinh tế lượng"
section_id: 10742
section_title: "Bài 3: Khoảng ước lượng cho hệ số hồi quy"
lesson_id: 11168
title: "Lý thuyết trọng tâm"
source_url: "https://www.onthiez.com/bai-tap/hoc-ly-thuyet.11168"
---
## **1. Khoảng ước lượng cho hệ số hồi quy (\(\beta_j, j = \overline{1, 3}\))**

-

**Khoảng tin cậy đối xứng:** (Dùng khi bài toán yêu cầu tìm khoảng tăng giảm biến thiên, thay đổi...)

\(\hat{\beta}_j - se(\hat{\beta}_j) \cdot t_{\alpha/2}^{(n-k)} \leq \beta_j \leq \hat{\beta}_j + se(\hat{\beta}_j) \cdot t_{\alpha/2}^{(n-k)}\)

-

**Khoảng tin cậy phải (KTC tối thiểu):**

\(\hat{\beta}_j - se(\hat{\beta}_j) \cdot t_{\alpha}^{(n-k)} \leq \beta_j\)

-

**Khoảng tin cậy trái (KTC tối đa):**

\(\hat{\beta}_j + se(\hat{\beta}_j) \cdot t_{\alpha}^{(n-k)} \geq \beta_j\)

>

**Lưu ý về dấu của \(\hat{\beta}_j\) khi xét quan hệ:**

-

Nếu \(\hat{\beta}_j > 0 \rightarrow\) Kiểm định (KTĐ) trái tương ứng với KTC tối thiểu (phải); KTĐ phải tương ứng với KTC tối đa (trái).

-

Nếu \(\hat{\beta}_j < 0 \rightarrow\) KTĐ phải tương ứng với KTC tối thiểu (phải); KTĐ trái tương ứng với KTC tối đa (trái).

---

## **2. Khoảng ước lượng đối với phương sai sai số ngẫu nhiên (\(\sigma^2\))**

-

**Khoảng tin cậy đối xứng:**

\(\frac{\hat{\sigma}^2 \cdot (n-k)}{\chi_{\alpha/2}^{2(n-k)}} \leq \sigma^2 \leq \frac{\hat{\sigma}^2 \cdot (n-k)}{\chi_{1-\alpha/2}^{2(n-k)}}\)

-

**Khoảng tin cậy phải (KTC tối thiểu):**

\(\frac{\hat{\sigma}^2 \cdot (n-k)}{\chi_{\alpha}^{2(n-k)}} \leq \sigma^2\)

-

**Khoảng tin cậy trái (KTC tối đa):**

\(\sigma^2 \leq \frac{\hat{\sigma}^2 \cdot (n-k)}{\chi_{1-\alpha}^{2(n-k)}}\)

---

**Chú thích ký hiệu:**

-

\(se(\hat{\beta}_j)\): Sai số chuẩn của hệ số hồi quy ước lượng.

-

\(t\): Phân phối Student với bậc tự do \((n-k)\).

-

\(\chi^2\): Phân phối Khi-bình phương với bậc tự do \((n-k)\).

-

\(n\): Số quan sát; \(k\): Số hệ số trong mô hình.
