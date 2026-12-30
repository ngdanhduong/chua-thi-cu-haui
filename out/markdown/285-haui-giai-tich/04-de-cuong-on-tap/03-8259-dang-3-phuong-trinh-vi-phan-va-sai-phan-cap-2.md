---
course_id: 285
course_title: "HaUI - Giải tích"
section_id: 8256
section_title: "Đề cương ôn tập"
lesson_id: 8259
title: "Dạng 3: Phương trình vi phân và sai phân cấp 2"
source_url: "https://www.onthiez.com/bai-tap/hoc-ly-thuyet.8259"
---
**1. PT vi phân cấp 2 hệ số hằng (Vi phân có sin cos)**

**Bài 1: Giải pt vi phân**

**y’’ – 7y’ + 6y = Sinx**

**Giải**

Tìm nghiệm tổng quát của phương trình thuần nhất:

y’’ -7y’ + 6y = 0

Xét phương trình đặc trưng: k2 - 7k + 6 = 0

⇒ k1 = 1 ; k2 = 6

⇒ Nghiệm tổng quát của phương trình thuần nhất: y = C1ex + C2e6x (C1,C2 - hằng số)

Ta có f(x) = sin x = e0x[0cosx + 1sinx]

α = 0 ; β=1 ; n = m = 0 ; t = max{m,n}= 0

Vì α ≠βi = ± i không là nghiệm của phương trình đặc trưng nên nghiệm riêng có dạng: y =e0x[Acosx + Bsinx] = Acosx + Bsinx

\(\Rightarrow y = A \cos x + B \sin x \\ \Rightarrow y' = -A \sin x + B \cos x \\ \Rightarrow y'' = -A \cos x - B \sin x\)

Thay vào PT ban đầu ta được

 \( -A \cos x - B \sin x - 7(-A \sin x + B \cos x) + 6(A \cos x + B \sin x) =\cos x(-A - 7B + 6A) + \sin x(7A + 5B) \\\)

\(\Rightarrow \cos x(-A - 7B + 6A) + \sin x(7A + 5B) = \sin x\)

\(\begin{array}{l} \left\{ {\begin{array}{*{20}{c}} {5A - 7B = 0}\\ {7A + 5B = 1} \end{array} \Leftrightarrow \left\{ {\begin{array}{*{20}{c}} {A = \frac{7}{{74}}}\\ {B = \frac{5}{{74}}} \end{array}} \right.} \right.\\ \Rightarrow y = \frac{7}{{74}}\cos x + \frac{5}{{74}}{\mathop{\rm s}\nolimits} {\rm{inx}} + {C_1}{e^x} + {C_2}{e^{6x}} \end{array} \)

**2. PT sai phân cấp 2 hệ số hằng (Sai phân không có Sin cos)**

Bài 1: y(n+2) – 5y(n+1) + 6y(n) = 3n(3n+6)

Giải

Xét pt thuần nhất: y(n+2) – 5y(n+1) + 6y(n) = 0

Xét pt đặc trưng: ⋋2 - 5⋋ + 6 = 0

\( \Leftrightarrow \left\{ {\begin{array}{*{20}{c}} {\lambda_1 = 3}\\ {\lambda_2 = 2} \end{array}} \right. \)

Vì pt đặc trưng có 2 nghiệm phân biệt => NTQ \(\overline y\)(n) = C13n + C22n

Xét f(n) = 3n(3n+6)

m=1, α = 3.

Vì α là nghiệm của pt đặc trưng nên nghiệm riêng là

\(\hat y\)(n) = n.3n(An+B) = 3n(An2+Bn)

\(\hat y\)(n+1) = 3n (3A(n+1)2 + 3B(n+1))

= 3n (3A(n2 + 2n + 1) + 3Bn + 3B)

= 3n (3An2 + (6A+3B) n + 3A + 3B)

\(\hat y\)(n+2) = 3n(9A(n+2)2 + 9(B+2))

= 3n (9A(n2 + 4n + 4) + 9Bn + 18B)

= 3n (9An2 + (36A+9B) n + 36A + 18B)

Thay \(\hat y\)(n), \(\hat y\)(n+1), \(\hat y\)(n+2)

3n (9An2 + (36A+9B) n + 36A + 18B) – 5.3n (3An2 + (6A+3B) n + 3A + 3B) + 6. 3n(An2+Bn) = 3n (6n+6)

⇒ 3n(6An + 21A + 3B) = 3n (6n+6)

\( \Rightarrow \left\{ {\begin{array}{*{20}{c}} {6A = 6}\\ {21A + 3B = 6} \end{array} \Rightarrow \left\{ {\begin{array}{*{20}{c}} {A = 1}\\ {B = - 5} \end{array}} \right.} \right. \)

⇒ \(\hat y\)(n) = 3n(n2 – 5n)

⇒ y(n) = C13n + C22n + 3n(n2 – 5n)

 **Bài 2: **Giải phương trình: y′′−3y′+2y=ex(2x+4)(1)

**Giải**

Phương trình thuần nhất là: y′′−3y′+2y=0(2)

Phương trình đặc trưng là: k2−3k+2=0(∗)

⇔k=1;k=2

Nghiệm của (2) là: yˉ​(x)=C1​e^x+C2​e^2x(C1​,C2​ là các hằng số)

Vế phải: f(x)=ex(2x+4)⇒{α=1 (là nghiệm đươn của phương trình đặc trưng (∗))

Pn​(x)=2x+4 (là đa thức bậc I)​

Nên nghiệm riêng có dạng: y^​(x)=xe^x(Ax+B)=e^x(Ax^2+Bx)

y^​(x)=xe^x(Ax+B)=e^x(Ax^2+Bx)

⇒y^​′(x)=e^x(Ax^2+Bx)+e^x(2Ax+B)

⇒y^​′′(x)=e^x(Ax^2+Bx)+e^x(2Ax+B)+e^x(2Ax+B)+e^x⋅2A

=e^x(Ax^2+Bx)+2e^x(2Ax+B)+e^x⋅2A

Thay y,y′,y′′ trong (1) bởi y^​,y^​′,y^​′′ và rút gọn ta được:

−e^x(2Ax+B)+e^x⋅2A=e^x(2x+4)

⇔−2Ax−B+2A=2x+4

⇒{−2A=2

−B+2A=4​

⇒{A=−1

B=−6​

⇒y^​(x)=xe^x(−x−6)

Nghiệm tổng quát của (1) là: y=C1​e^x+C2​e^2x+xe^x(−x−6)(C1​,C2​ là hằng số)
