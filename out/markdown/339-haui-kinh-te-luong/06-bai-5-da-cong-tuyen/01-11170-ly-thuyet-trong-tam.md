---
course_id: 339
course_title: "HaUI - Kinh tế lượng"
section_id: 10744
section_title: "Bài 5: Đa cộng tuyến"
lesson_id: 11170
title: "Lý thuyết trọng tâm"
source_url: "https://www.onthiez.com/bai-tap/hoc-ly-thuyet.11170"
---
## **ĐA CỘNG TUYẾN**

Để xác định mô hình ban đầu có hiện tượng đa cộng tuyến hay không, ta sử dụng mô hình hồi quy phụ:

-

**Mô hình hồi quy (MH HQ) ban đầu:** \(Y = \beta_1 + \beta_2 X_2 + \beta_3 X_3 + u_i\)

-

**Các MH HQ phụ:**

  -

(2) \(X_2 = \alpha_1 + \alpha_2 X_3 + U_i\)

  -

(3) \(X_3 = \gamma_1 + \gamma_2 X_2 + U_i\)

\(\Rightarrow\) (2) \(X_2 = \alpha_1 + \alpha_2 X_3 + V_i\)

(3) \(X_3 = \gamma_1 + \gamma_2 X_2 + V_i\)

---

### **1. Kiểm định thông qua Hệ số xác định bội (\(R^2\))**

Để đưa ra kết luận có hiện tượng đa cộng tuyến hay không, ta kiểm định sự phù hợp của mô hình (2) và (3):

-

**Giả thuyết: **\(H_0: R^2_p = 0\) (Không có ĐCT trong MH (1))

-

**Đối thuyết: **\(H_1: R^2_p > 0\) (Có ĐCT)

-

**Thống kê kiểm định:**

\(F_{qs} = \frac{R^2_p}{1 - R^2_p} \cdot \frac{n - k^*}{k^* - 1}\)

*(Trong đó \(k*=k-1\))*

-

**Miền bác bỏ:** \(F_{qs} > F_{\alpha}^{(k^* - 1, n - k^*)}\)

Vì MH HQ phụ (2) và (3) là mô hình 2 biến, nên kiểm định sự phù hợp tương đương kiểm định cho hệ số góc bằng 0 hay khác 0

-

\(H_0: \alpha_2 = 0\) (hoặc \(\gamma_2 = 0\)) \(\implies\) Không có ĐCT

-

\(H_1: \alpha_2 \neq 0\) (hoặc \(\gamma_2 \neq 0\)) \(\implies\) Có ĐCT

-

**Thống kê kiểm định:**

\(t_{qs} = \frac{\hat{\alpha}_2 - \alpha_2^0}{se(\hat{\alpha}_2)}\)

-

**Miền bác bỏ:** \(|t_{qs}| > t_{\alpha/2}^{(n - k^*)}\)

---

### **2. Note: Biện pháp khắc phục ĐCT**

Khi có khuyết tật đa cộng tuyến, biện pháp khắc phục đơn giản nhất là **bỏ bớt một biến độc lập** ra khỏi mô hình ban đầu.
