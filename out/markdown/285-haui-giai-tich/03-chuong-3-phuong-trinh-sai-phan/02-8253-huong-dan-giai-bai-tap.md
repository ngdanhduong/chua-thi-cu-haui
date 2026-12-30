---
course_id: 285
course_title: "HaUI - Giải tích"
section_id: 8251
section_title: "Chương 3: Phương trình sai phân"
lesson_id: 8253
title: "Hướng dẫn giải bài tập"
source_url: "https://www.onthiez.com/bai-tap/hoc-ly-thuyet.8253"
---
**1. Dạng 1: Phương trình sai phân tuyến tính không thuần nhất cấp 1 hệ số hằng**

Ví dụ: Giải phương trình:

y(n+1) – 7y(n) = 7n(14n – 7)

***Giải***

+ Pt thuần nhất tương ứng với pt đã cho là

y(n+1) – 7y(n) = 0

⇒ Phương trình đặc trưng là ⋋ - 7 = 0 => ⋋ = 7

⇒ Phương trình có nghiệm tổng quát là

y (n) = 7n.C

Xét 7n(14n – 7) = f(n) có m=1, α = 7

⇒ α là nghiệm của phương trình đặc trưng

⇒ \(\hat y\)(n) = 7n(An + B).n

⇒ \(\hat y\)(n+1) = 7n+1(A(n+1) + B).(n+1)

= 7n.7.(A(n+1) + B)

= 7n.(7A(n+1) + 7B).(n+1)

= 7n.(7A(n2 + 2n + 1) +7B(n+1))

= 7n.(7An2 + (14A+7B)n + 7A + 7B)

Thay y(n), y(n+1) vào pt ban đầu ta được

7n.(7An2 + (14A+7B)n + 7A + 7B) = 7n+1 (An2 + Bn)

7n.(14An + 7A + 7B) = 7n.(14n – 7)

\(\left\{ {\begin{array}{*{20}{c}} {14A = 14}\\ {7A + 7B = - 7} \end{array} \Leftrightarrow \left\{ {\begin{array}{*{20}{c}} {A = 1}\\ {B = - 2} \end{array}} \right.} \right. \)

⇒ \(\hat y\)(n) = 7n(n2 – 2n)

⇒ y(n) = 7n C + 7n(n2 – 2n)

**2.** **Dạng 2: Phương trình sai phân tuyến tính cấp 2 hệ số hằng**

Bài tập:

y(n+2) – 7y(n+1) + 12y(n) = 0

***Giải***

Xét pt đặc trưng

\( \lambda^2 - 7\lambda + 12 = 0 \) \( \Leftrightarrow \left\{ {\begin{array}{*{20}{c}} {\lambda = 4}\\ {\lambda = 3} \end{array}} \right. \)

Pt (1) có 2 nghiệm phân biệt nên ta có NTQ là

y(n) = C14n + C23n

y(n+2) – 8y(n+1) +16y(n) = 0

Pt đặc trưng ⋋2 - 8⋋ + 16 = 0

⇒⋋1=⋋2 =4

⇒ NTQ: y(n) = (C1 + nC2).4n

**Dạng 3: Pt sai phân tuyến tính không thuần nhất (2 hệ số hằng)**

Bài tập: y(n+2) – 4y(n+1) + 3y(n) = 2n(n-1) (1)

***Giải***

Xét pt thuần nhất tương ứng:

y(n+2) – 4y(n+1) + 3y(n) = 0

Xét pt đặc trưng : ⋋2 - 4⋋+ 3 = 0

\( \Leftrightarrow \left\{ {\begin{array}{*{20}{c}} {\lambda = 3}\\ {\lambda = 1} \end{array}} \right. \)

Vì pt đặc trưng có 2 nghiệm phân biệt => NTQ \(\overline y\)(n) = C13n + C2

Xét f(n) = 2n(n-1)

m=1, α = 2.

+ α không là nghiệm của pt đặc trưng nên nghiệm riêng là

\(\hat y\)(n) = 2n(An+B)

\(\hat y\)(n+1) = 2n (2A(n+1) + 2B)

 = 2n (2An + 2A + 2B)

\(\hat y\)(n+2) = 2n(4A(n+2) + 4B)

 = 2n(4An + 8A + 4B)

Thay \(\hat y\) (n), \(\hat y\) (n+1), \(\hat y\) (n+2)

⇒ 2n(4An + 8A + 4B) – 4. 2n (2An + 2A + 2B) + 3. 2n(An+B) = 2n(n-1)

⇒ 2n(-An-B) = 2n(n-1)

\( \Leftrightarrow \left\{ {\begin{array}{*{20}{c}} {A = -1}\\ {B = 1} \end{array}} \right. \)

⇒ \(\hat y\)(n) = 2n(-n+1)

⇒ y(n) = C13n + C2 + 2n(-n+1)

**Dạng 3: Ứng dụng pt sai phân giải các bài toán về lãi suất**

**Bài 1**: Gửi vào ngân hàng số tiền là a đồng theo mức kì hạn 1 tháng với lãi suất r%/ tháng. Tính cả vốn và lãi Tn sau n tháng

***Giải***

+ T0 là số tiền gửi ban đầu: T0 = a

+ T1 là số tiền gửi sau 1 tháng: T1= T0 + r.T0

+ T2 là số tiền gửi sau 2 tháng: T2 = T1 + r.T1

…..

+ Tn+1 là số tiền gửi sau n+1 tháng: Tn+1 = Tn + r.Tn

Bài toán dẫn đến việc thiết lập phương trình sai phân thuần nhất sau

Tn+1 – (1+r).Tn = 0, T0 = a

Xét pt đặc trưng: ⋋ - (1+r) = 0

⇒ ⋋ = 1+r

T0 = a ⇒ C = a

⇒ T(n) = a.(1+r)n

Như vậy, số tiền có được sau n tháng là Tn
