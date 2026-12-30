---
course_id: 285
course_title: "HaUI - Giải tích"
section_id: 8247
section_title: "Chương 2: Phương trình vi phân"
lesson_id: 8249
title: "Hướng dẫn giải bài tập"
source_url: "https://www.onthiez.com/bai-tap/hoc-ly-thuyet.8249"
---
**BÀI TẬP **

**Bài 1: **

**a. Tìm nghiệm tổng quát của phương trình: y’ - 2x + 3= 0 **

**b. Tìm một nghiệm riêng biết y(0) = 1 **

**Giải **

a. Ta có: y’ = 2x - 3 ⇔ \(\frac{dy}{dx}\) = 2x - 3

⇔ dy =(2x - 3)dx

\(\int\)dy = \(\int\)(2x - 3) dx

y = \(\frac{2x^2}{2}\) - 3x + c

y = x2 - 3x + C ⇒ nghiệm tổng quát

b. Vì có y(0) = 1

⇒ y(0) = 0 - 3.0 + 1 = 1

⇒ C = 1

⇒ nghiệm riêng y= x2 - 3x + 1

**Bài 2: Giải phương trình vi phân sau **

**(1 + y2)2 = 2y.y’**\(\sqrt{1-x^2}\)

**Giải **

(1 + y2)2 =** = **2y.\(\sqrt{1-x^2}\).\(\frac{dy}{dx}\)

⇒ \(\frac{dx}{\sqrt{1-x^2}}=\frac{2ydy}{(1+y^2)^2}\)

(x ≠ ± 1)

\(\int\frac{dx}{\sqrt{1-x^2}}=\int\frac{2ydy}{(1+y^2)^2}\)

\(\arcsin x + C = \int (1+y^2)^{-2} \, d(1+y^2)\)

⇒ arcsinx + C = \(\frac{-1}{1+y^2}\) ⇒ nghiệm tổng quát

**Bài 3: Giải phương trình vi phân sau:(x+2y)dx+xdy=0**

Giải

xdy = -(x+2y)dx

⇒ \(\frac{dy}{dx}=\frac{x+2y}{x}\)

\(\Leftrightarrow y' = -1 - 2\frac{y}{x}\)

Đặt \(\frac{y}{x}\) = u ⇒ y = u.x ⇒ y' = u'x+u

Ta có: y’ = -1 -2u

⇒ u’x + u = - 1 - 2u

⇒ u’x = -1 - 3u ⇔ \(\frac{du}{dx}\)x = -1 - 3u

⇔ \(\frac{du}{-1-3du}=\frac{dx}{x}\)

\(\begin{aligned} &\Rightarrow \int \frac{du}{-1 - 3u} = \int \frac{dx}{x} \\[12pt] &\Leftrightarrow -\frac{1}{3} \int \frac{d(1 + 3u)}{1 + 3u} = \ln |x| \\[12pt] &\Leftrightarrow \ln |x| = -\frac{1}{3} \ln |1 + 3u| + \ln C \\[12pt] &\Leftrightarrow \ln |x| = \ln |1 + 3u|^{-\frac{1}{3}} + \ln C \\[12pt] &\Leftrightarrow x = C (1 + 3u)^{-\frac{1}{3}} \end{aligned}\)

**Bài 4: Giải phương trình vi phân sau: **

**xy’ - 2y = 2x4**

Giải:

Với x ≠ 0 ta có \(y'-\frac{2}{x}y=2x^3\)

Đặt p(x) = \(\frac{-2}{x}\); q(x) = 2x3

Nghiệm của phương trình là: y = (\(\int\)q(x).e\(\int\)p(x)dxdx+c).e-\(\int\)p(x)dx

\(\begin{aligned} &= \left( \int 2x^3 \cdot e^{\int \frac{-2}{x} \, dx} \, dx + C \right) \cdot e^{-\int \frac{-2}{x} \, dx} \\[12pt] &= \left( \int 2x^3 \cdot e^{-2 \ln |x|} \, dx + C \right) \cdot e^{2 \ln |x|} \\[12pt] &= \left( \int 2x^3 \cdot \frac{1}{x^2} \, dx + C \right) \cdot x^2 \end{aligned}\)

\(\begin{aligned} &= \left( \int 2x \, dx + C \right) x^2 \\[12pt] &= (x^2 + C) x^2 \end{aligned}\)

⇒ nghiệm của phương trình

**Bài 5: Giải phương trình sau: **\(y'' + 6y' - 7y = e^x (16x - 6)\)

Giải

Xét phương trình đặc trưng: k2+6k-7 = 0

k1=1; k2=-7

⇒ nghiệm tổng quát của phương trình là:

Y = C1.ex+C2.e-7x(C1,C2 - hằng số)

F(x) = ex(16x-6)

α = 1; n = 1

Vì α = 1 là 1 nghiệm đơn của phương trình đặc trưng nên nghiệm riêng có dạng:

y = xex(Ax+B)

 = ex(Ax2+Bx)

y’ = ex(Ax2+Bx) + ex(2Ax+B)

y’’= ex(Ax2+(2A+B)x+B)+ex(2Ax+2A+B)

\(0x^2 + 16Ax + (2A + 8B) = 16x - 6\)

\(\begin{cases} 16A = 16 \\ 2A + 8B = -6 \end{cases}\) \(\Leftrightarrow \begin{cases} A = 1 \\ B = -1 \end{cases}\)

\(\begin{aligned} \text{nghiệm riêng: } & y_p = e^x (x^2 - x) \\[6pt] \text{nghiệm tổng quát: } & y = C_1 e^x + C_2 e^{-7x} + e^x (x^2 - x) \end{aligned}\)

** Bài 6: Giải phương trình vi phân: y’’ -7y’ + 6y = sinx**

Giải

Tìm nghiệm tổng quát của phương trình thuần nhất:

y’’ -7y’ + 6y = 0

Xét phương trình đặc trưng: k2 - 7k + 6 = 0

⇒ k1 = 1 ; k2 = 6

⇒ Nghiệm tổng quát của phương trình thuần nhất: y = C1ex + C2e6x (C1,C2 - hằng số)

Ta có f(x) = sin x = e0x[0cosx + 1sinx]

α = 0 ; β=1 ; n = m = 0 ; t = max{m,n}= 0

Vì α ≠βi = ± i không là nghiệm của phương trình đặc trưng nên nghiệm riêng có dạng: y =e0x[Acosx + Bsinx] = Acosx + Bsinx

⇒ y’ = -A sinx + B cosx

⇒ y’’ = -Acosx - Bsinx

Thay vào phương trình ban đầu ta được:

\((-A \cos x - B \sin x) - 7(-A \sin x + B \cos x) + 6(A \cos x + B \sin x) = \sin x\)

\(\begin{array}{l} \left\{ {\begin{array}{*{20}{c}} {5A - 7B = 0}\\ {7A + 5B = 1} \end{array} \Leftrightarrow \left\{ {\begin{array}{*{20}{c}} {A = \frac{7}{{74}}}\\ {B = \frac{5}{{74}}} \end{array}} \right.} \right.\\ \Rightarrow y = \frac{7}{{74}}\cos x + \frac{5}{{74}}{\mathop{\rm s}\nolimits} {\rm{inx}} + {C_1}{e^x} + {C_2}{e^{6x}} \end{array} \)
