---
course_id: 339
course_title: "HaUI - Kinh tế lượng"
section_id: 10743
section_title: "Bài 4: Hồi quy với biến giả"
lesson_id: 11169
title: "Lý thuyết trọng tâm"
source_url: "https://www.onthiez.com/bai-tap/hoc-ly-thuyet.11169"
---
## 1. Kiểm định cho Hệ số hồi quy

**Bài toán kiểm định cho Hệ số hồi quy**

-

**Công thức kiểm định:**

\(t_{qs} = \frac{\hat{\beta}_j - \beta_j^*}{se(\hat{\beta}_j)}\)

-

**Bảng tiêu chuẩn kiểm định:**

                             | **Giả thuyết H0​** | **Đối thuyết H1​** | **Miền bác bỏ (Wα​)** | **Ghi chú từ ngữ** |
| --- | --- | --- | --- |
| \(\beta_j = \beta_j^*\) | \(\beta_j \neq \beta_j^*\) | $ | thay đổi ntn, thay đổi bao nhiêu |
| \(\beta_j \leq \beta_j^*\) | \(\beta_j > \beta_j^*\) | \(t_{qs} > t_{\alpha}^{(n-k)}\) | Tối thiểu: nhiều hơn, ít nhất |
| \(\beta_j \geq \beta_j^*\) | \(\beta_j < \beta_j^*\) | \(t_{qs} < -t_{\alpha}^{(n-k)}\) | Tối đa: nhiều nhất, ít hơn |

---

## 2. Kiểm định cho Phương sai

### a. Kiểm định giả thiết đối với \(\sigma^2\)

-

**Công thức:**

\(\chi^2 = \frac{(n-k) \cdot \hat{\sigma}^2}{\sigma_0^2}\)

-

**Miền bác bỏ:**

  -

Với \(H_1: \sigma^2 \neq \sigma_0^2 \implies \chi^2 > \chi_{\alpha/2}^{2(n-k)}\) hoặc \(\chi^2 < \chi_{1-\alpha/2}^{2(n-k)}\)

  -

Với \(H_1: \sigma^2 > \sigma_0^2 \implies \chi^2 > \chi_{\alpha}^{2(n-k)}\)

  -

Với \(H_1: \sigma^2 < \sigma_0^2 \implies \chi^2 < \chi_{1-\alpha}^{2(n-k)}\)

###

### b. Kiểm định cho hệ số xác định bội \(R^2\) (Kiểm định sự phù hợp)

-

\(H_0: R^2 = 0\) (Mô hình không phù hợp, \(X_2, X_3\) không đồng thời ảnh hưởng lên \(Y\))

-

\(H_1: R^2 > 0\) (Mô hình phù hợp, có ít nhất 1 yếu tố \(X_2, X_3\) ảnh hưởng lên \(Y\))

-

**Thống kê F:**

\(F_{qs} = \frac{R^2}{1-R^2} \cdot \frac{n-k}{k-1}\)

-

**Miền bác bỏ (MBB):** \(F_{qs} > F_{\alpha}^{(k-1, n-k)}\)

-

**Kết luận:**

  -

\(F_{qs} \in W_\alpha \implies\) Mô hình phù hợp.

  -

\(F_{qs} \notin W_\alpha \implies\) Mô hình không phù hợp.

---

##  3. Kiểm định sự thu hẹp hồi quy

**Bài toán: Mở rộng hồi quy hoặc kiểm định các ràng buộc**

-

\(Y = \beta_1 + \beta_2 X_2 + \beta_3 X_3 + u_i\)

- \(Y = \alpha_1 + \alpha_2 X_2 + v\)
- \(Y = \gamma_1 + \gamma_2 X_3 + v\)
-

**Giả thuyết:**

  -

\(H_0\): Có nên bỏ biến

  -

\(H_1\): Không nên bỏ biến

-

**Công thức \(F_{qs}\):**

\(F_{qs} = \frac{R^2_{trước} - R^2_{sau}}{1 - R^2_{trước}} \cdot \frac{n-k}{m}\)

*Hoặc dùng RSS:*

\(F_{qs} = \frac{(RSS_2 - RSS_1) / m}{RSS_1 / (n-k)}\)

*(Trong đó \(m\) là số biến độc lập bị loại bỏ).*

-

**Quyết định:**

  -

\(F_{qs} > F_{\alpha}^{(m, n-k)} \implies\) Thuộc \(W_\alpha \implies\) **Không nên bỏ** biến.

  -

\(F_{qs} \leq F_{\alpha}^{(m, n-k)} \implies\) Không thuộc \(W_\alpha \implies\) **Nên bỏ** biến.
