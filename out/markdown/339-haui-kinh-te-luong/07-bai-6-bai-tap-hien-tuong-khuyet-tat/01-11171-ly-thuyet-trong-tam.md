---
course_id: 339
course_title: "HaUI - Kinh tế lượng"
section_id: 10904
section_title: "Bài 6: Bài tập hiện tượng (khuyết tật)"
lesson_id: 11171
title: "Lý thuyết trọng tâm"
source_url: "https://www.onthiez.com/bai-tap/hoc-ly-thuyet.11171"
---
## BÀI TẬP HIỆN TƯỢNG (KHUYẾT TẬT)

Phương sai thay đổi => Dùng pp bình phương nhỏ nhất có trọng số

**Mô hình gốc: **\(Y = \beta_1 + \beta_2 X_2 + \beta_3 X_3 + u \quad (1)\)

###

### **1. Các loại kiểm định dựa trên hàm hồi quy phụ**

-

**Kiểm định White:** Sử dụng hàm hồi quy phụ có dạng:

\(e_i^2 = \alpha_1 + \alpha_2 X_2 + \alpha_3 X_3 + \alpha_4 X_2^2 + \alpha_5 X_3^2 + \alpha_6 X_2 X_3 + v\)

\(\Rightarrow e_i^2= \alpha_1 + \alpha_2 (X_1)^2 +V\)

-

**Kiểm định Park:** Sử dụng hàm hồi quy phụ:

\(\ln(e_i^2) = \alpha_1 + \alpha_2 \ln(X_j) + v \quad (j = 2, 3)\)

-

**Kiểm định dựa trên biến phụ thuộc \(\hat{Y}\):**

\(e_i^2 = \alpha_1 + \alpha_2 (\hat{Y})^2 + v\)

---

### **2. Cách kết luận hiện tượng PSTĐ (Dùng cho cả 3 loại trên)**

Để đưa ra kết luận có hiện tượng PSTĐ hay không, ta kiểm định sự phù hợp của mô hình hồi quy phụ:

#### ***Cách A: Kiểm định giả thuyết về \(R^2\) của mô hình phụ***

-

**Giả thuyết:**

  -

\(H_0: R_p^2 = 0\) (Hàm (1) không có PSTĐ)

  -

\(H_1: R_p^2 > 0\) (Hàm (1) có PSTĐ)

-

**Thống kê kiểm định F:**

\(F_{qs} = \frac{R_p^2}{1 - R_p^2} \cdot \frac{n - k^*}{k^* - 1}\)

-

**Miền bác bỏ (MBB):** \(F_{qs} > F_{\alpha}^{(k^*-1, n-k^*)}\)

####

#### ***Cách B: Kiểm định giả thuyết về hệ số góc (\(hsg = 0\))***

-

**Giả thuyết:**

  -

\(H_0: \alpha_j = 0\) (Hàm (1) không có PSTĐ)

  -

\(H_1: \alpha_j \neq 0\) (Hàm (1) có PSTĐ)

-

**Thống kê kiểm định t:**

\(t_{qs} = \frac{\hat{\alpha}_j - 0}{se(\hat{\alpha}_j)}\)

-

**Miền bác bỏ (MBB):** \(|t_{qs}| > t_{\alpha/2}^{(n-k^*)}\)

####

#### ***Cách C: Kiểm định theo đại lượng Chi-bình phương (\(\chi^2\))***

-

**Giả thuyết:**

  -

\(H_0\): Hàm (1) không có PSTĐ

  -

\(H_1\): Hàm (1) có PSTĐ

-

**Thống kê kiểm định:**

\(\chi_{qs}^2 = n \cdot R_p^2\)

-

**Miền bác bỏ (MBB):** \(\chi_{qs}^2 > \chi_{\alpha}^2(m)\) => tạo bảng chi BP

*(Với \(m\) là số biến độc lập trong mô hình phụ)*
