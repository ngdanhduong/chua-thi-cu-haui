---
course_id: 285
course_title: "HaUI - Giải tích"
section_id: 8251
section_title: "Chương 3: Phương trình sai phân"
lesson_id: 8252
title: "Mindmap, lý thuyết trọng tâm"
source_url: "https://www.onthiez.com/bai-tap/hoc-ly-thuyet.8252"
---
![image](../../../assets/285/1742888746-image_e34d3923.png)

**CHƯƠNG 3: PHƯƠNG TRÌNH SAI PHÂN**

**Bài 1: Đại cương về các phương trình sai phân**

**1. Các khái niệm cơ bản**

- Cho y = yn, n € Z

+ Sai phân cấp 1 có dạng ∆y(n) = y n+1 - yn

+ Sai phân cấp 2: ∆2y(n) = ∆(∆yn) = ∆y n+1 - ∆yn

+ Sai phân cấp k: ∆ky(n) = ∆(∆k-1y(n))

Phương trình sai phân dạng tổng quát có dạng:

F(n, ∆ky(n), ∆k-1y(n),….. ∆y(n), y(n)) = 0

Trong đó y = y(n) là hàm cần tìm

∆y(n), ∆2y(n),….. ∆ky(n) là sai phân các cấp

Nghiệm tổng quát của phương trình sai phân có dạng:

y(n) = φ

![image](../../../assets/285/1733930205-image-20241211221647-16_f502d5b3.png)

(n, C1, C2,….Ck)

Nghiệm riêng: y(n) = φ(n, \(C_1^0,C_2^0,...,C_0^k\))

**Bài 2: Phương trình sai phân cấp 1**

**1. Phương trình tuyến tính hệ số hằng**

- là phương trình có dạng

ay(n+1) + by(n) = f(n), ab-const

f(n) = 0 → Phương trình sai phân thuần nhất

f(n) ≠ 0 → X

Bài giải

B1: Tìm nghiệm tổng quát của phương trình thuần nhất

ay(n+1) + by(n) = 0

- Xét pt đặc trưng: a ⋋ + b = 0

- ⋋ = \(\frac{-b}{a}\)
- Nghiệm tổng quát của phương trình thuần nhất: y(n) = C \((\frac{-b}{a})^n\)

**2. Phương trình sai phân tuyến tính không thuần nhất cấp 1 hệ số hằng**

ay(n+1) + by(n) = f(n), ab-const (1)

Cách giải:

B1: ay(n+1) + by(n) = 0 => NTQ (2): y(n) = C \((\frac{-b}{a})^n\)

Tìm một nghiệm riêng của \(​​​​\overline{y}n\) của phương trình (1)

NTQ của pt (1) là y(n) =\(​​​​\overline{y}n\) + \(\hat y(n)\)

Trường hợp vế phải: f(n) = αn Pm(n) (Pm(n) là đa thức bậc n)

+ α không là nghiệm của pt đặc trưng

⇒ y(n) = αn Qm

![image](../../../assets/285/1733930205-image-20241211221647-35_2d6316ea.png)

(n)

+ a là nghiệm của pt đặc trưng

⇒ \(\hat y(n)\) = n.αn Qm(n)

(Qm(n) là đa thức bậc m và hệ số của nó được tìm bằng phương pháp hệ số bất định)

**3. Phương trình sai phân cấp 2**

**a. PT sai phân tuyến tính cấp 2 hệ số hằng có dạng**

ay(n+2) + by(n+1) + cy(n) = 0 (1)

B1: Giải pt đặc trưng: a⋋2 + b⋋ + c = 0

+Nghiệm phân biệt:

y(n) = \(C_1\lambda_1^n+C_2\lambda_2^n\)

![image](../../../assets/285/1733930206-image-20241211221647-43_e0ee3b3a.png)

+ Nghiệm kép: y(n) = (C1 + C2n)⋋n

+ Nghiệm phức liên hợp: ⋋1,2 = α +- iβ

 α + iβ = r.(Cos iφ

![image](../../../assets/285/1733930206-image-20241211221647-46_e28b1516.png)

 + iSin φ)

⇒ Y(n) = rn(C1. Cos nφ + C2 Sin nφ)

r = \(\sqrt{\alpha^2+\beta^2}\)

**b. PT sai phân tuyến tính không thuần nhất ( 2 hệ số hằng)**

ay(n+2) + by(n+1) + cy(n) = f(n) (1)

Cách giải

B1: ay(n+2) + by(n+1) + cy(n) = 0

Tìm một nghiệm riêng của \(​​​​\overline{y}n\) của phương trình (1)

NTQ của pt (1) là y(n) = y(n) =\(​​​​\overline{y}n\) + \(\hat y(n)\)

B2: Xét trường hợp vế phải f(n) = αn Pm(n)

+ α không là nghiệm của pt đặc trưng

⇒ \(\hat y\)(n) = αn Qm(n)

+ a là nghiệm đơn

⇒ \(\hat y\)(n) = n. αn Qm(n)

+ a là nghiệm kép

⇒\(\hat y\)(n) = n2. αnQm(n)
