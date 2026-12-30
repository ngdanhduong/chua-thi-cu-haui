---
course_id: 285
course_title: "HaUI - Giải tích"
section_id: 8256
section_title: "Đề cương ôn tập"
lesson_id: 8257
title: "Dạng 1: Phương trình vi phân cấp 1"
source_url: "https://www.onthiez.com/bai-tap/hoc-ly-thuyet.8257"
---
**1. Phương trình phân ly**

**Bài 1: Giải các phương trình sau:**

a. xydx + (x+1).dy = 0

b. 4y2 +1 dx = xydy

c. (x2 – 1).y’ + 2xy2 = 0

**Giải**

a. xydx = - (x+1).dy

\(\begin{array}{l} \Rightarrow \frac{{x.dx}}{{x + 1}} = \frac{{ - dy}}{y}\\ \Rightarrow \int {\frac{{x.dx}}{{x + 1}} = \int {\frac{{ - dy}}{y}} } \\ \Rightarrow \int {\left( {1 - \frac{1}{{x + 1}}} \right).dx = - \ln \left| y \right| + C} \\ \Rightarrow x - \ln \left| {x + 1} \right| = - \ln \left| y \right| + C \end{array} \)

b. 4\(\sqrt{y^2+1}\)dx = xydy

\(\begin{array}{l} \int {\frac{{4dx}}{x} = \int {\frac{{ydy}}{{\sqrt {{y^2} + 1} }}} } \\ \Rightarrow 4\ln |x| + C = \sqrt {{y^2} + 1} \end{array} \)

c. (x2 – 1).y’ + 2xy2 = 0

⇒ (x2 – 1).\(\frac{dy}{dx}\) = - 2xy2

⇒ \(\frac{dy}{y ^2}\) = \(\frac{-2xdx}{x^2-1}\)

\(\int \frac{dy}{y^2} = \int \frac{-2xdx}{x^2 - 1}\)

\(\begin{aligned} \frac{-1}{y} + C &= -\int (x^2 - 1)^{-1} \, d(x^2 - 1) \\[12pt] \frac{-1}{y} + C + \ln |x^2 - 1| &= 0 \end{aligned}\)

**Bài 2: Giải các phương trình vi phân**

a. \(y'(x^2 + 1) = y^2 + 1, \quad y(0) = 1\)
 b. (3x + 4)dy = (3x + 2)(y^2 - 4)dx

**Giải**

a. dy/dx * (x^2 + 1) = y^2 + 1

=> dy / (y^2 + 1) = dx / (x^2 + 1)

=> ∫ dy / (y^2 + 1) = ∫ dx / (x^2 + 1)

=> arctan y = arctan x + C
 Do y(0) = 1

=> arctan 1 = arctan 0 + C => C = π/4
 Vậy nghiệm riêng là: arctan y - arctan x = π/4

b. Ta có: x ≠ -4/3, y ≠ ±2

=> 1 / (y^2 - 4) dy = (3x + 2) / (3x + 4) dx

=> ∫ 1 / (y^2 - 4) dy = ∫ (3x + 2) / (3x + 4) dx

=> (1/4) ln| (y - 2) / (y + 2) | = ∫ (1 - 2 / (3x + 4)) dx

=> (1/4) ln| (y - 2) / (y + 2) | = x - (2/3) ln|3x + 4| + C
 Nghiệm tổng quát là:

(1/4) ln| (y - 2) / (y + 2) | = x - (2/3) ln|3x + 4| + C (C - hằng số)
 Nghiệm kì dị là: y = 2; y = -2

**2. Pt đẳng cấp (thuần nhất)**

**Bài 1: Giải các phương trình sau**

a. (y2 – 2xy).dx + x2dy = 0

b. 2x3y’ = y(2x2 – y2)

**Giải**

a. (y2 – 2xy).dx + x2dy = 0

\((y^2 - 2xy)dx + x^2 dy = 0\)

\(\Rightarrow (y^2 - 2xy)dx = -x^2 dy\)

\(\Rightarrow \frac{dy}{dx} = \frac{-y^2 + 2xy}{x^2}\)

\(\Rightarrow y' = -\left(\frac{y}{x}\right)^2 + 2\left(\frac{y}{x}\right)\)

Đặt \(\dfrac{y}{x} = u \Rightarrow y = ux \Rightarrow y' = u'x + u\)

\(-u^2 + 2u = u'x + u\)

\(\Rightarrow -u^2 + u = u'x\)

\(\Rightarrow \frac{du}{dx} \cdot x = u - u^2\)

\(\Rightarrow \int \frac{du}{u - u^2} = \int \frac{dx}{x}\)

\(\Rightarrow \int \frac{du}{u(1 - u)} = \int \frac{dx}{x}\)

\(\Rightarrow \int \left(\frac{1}{u} + \frac{1}{1 - u}\right) du = \ln\vert{}x\vert{} + C_1\)

\(\Rightarrow \ln\vert{}u\vert{} - \ln\vert{}1 - u\vert{} = \ln\vert{}x\vert{} + C_1\)

\(\Rightarrow \ln\left\vert{}\frac{u}{1 - u}\right\vert{} = \ln\vert{}x\vert{} + C_1\)

\(\Rightarrow \left\vert{}\frac{u}{1 - u}\right\vert{} = C \cdot \vert{}x\vert{} \quad (C = e^{C_1} > 0)\)

\(\Rightarrow \frac{u}{1 - u} = Cx \quad (C \neq 0)\)

Thay \(u = \dfrac{y}{x}\) vào ta được:

\(\frac{\frac{y}{x}}{1 - \frac{y}{x}} = Cx \Rightarrow \frac{y}{x - y} = Cx \Rightarrow y = Cx(x - y)\)

b. 2x3y’ = y(2x2 – y2)

\(\begin{array}{l} \Rightarrow \frac{{dy}}{{dx}}.2{x^3} = y\left( {2{x^2} - {y^2}} \right)\\ \Rightarrow \frac{{dy}}{{dx}} = \frac{{2{x^2}y - {y^3}}}{{2{x^3}}}\\ \Rightarrow \frac{{dy}}{{dx}} = \frac{y}{x} - \frac{1}{2}.{\left( {\frac{y}{x}} \right)^3}\\ \Rightarrow y' = \frac{y}{x} - \frac{1}{2}.{\left( {\frac{y}{x}} \right)^3} \end{array} \)

Đặt \(\frac{y}{x}\) = u

y = ux ⇒ y’ = u’.x + u

⇒ u - \(\frac{1}{2}\).u3 = u’.x + u

\(\iff u'x = -\frac{1}{2}u^3\) \(\iff x \cdot \frac{du}{dx} = -\frac{1}{2}u^3\)

Với \(u \neq 0\), chuyển biến \(u\) sang vế trái và \(x\) sang vế phải:

\(-\frac{2}{u^3} du = \frac{dx}{x}\)

\(\int -2 u^{-3} du = \int \frac{dx}{x}\)

\(\iff \frac{1}{u^2} = \ln\vert{}x\vert{} + C\)

Thay \(u = \frac{y}{x}\) vào, ta được nghiệm tổng quát:

\(\frac{1}{\left(\frac{y}{x}\right)^2} = \ln |x| + C \Rightarrow \frac{x^2}{y^2} = \ln |x| + C\)

\(\Rightarrow x^2 = y^2 (\ln |x| + C)\)

**Bài 2: Giải phương trình **

 xy.y' + x^2 - 2y^2 = 0 (1)
 **Giải**

\(x \neq 0, y \neq 0 \text{, phương trình (1)} \Rightarrow y' = 2\frac{y}{x} - \frac{x}{y} \quad (2) \\[8pt] \text{Đặt } u = \frac{y}{x} \Rightarrow y = u \cdot x \Rightarrow y' = u' \cdot x + u \text{, (2)} \Rightarrow u' \cdot x + u = 2u - \frac{1}{u} \\[8pt] \Rightarrow u' \cdot x = u - \frac{1}{u} \\[8pt] \Rightarrow \frac{du}{dx} \cdot x = \frac{u^2 - 1}{u} \\[8pt] \text{Với } \frac{u^2 - 1}{u} \neq 0 \Rightarrow \frac{u}{u^2 - 1} \, du = \frac{dx}{x} \\[8pt] \Rightarrow \int \frac{u}{u^2 - 1} \, du = \int \frac{dx}{x} \\[8pt] \Rightarrow \frac{1}{2} \ln |u^2 - 1| = \ln |x| + C \\[8pt] \text{Thay } u = \frac{y}{x} \Rightarrow \text{Nghiệm tổng quát của (1) là:} \\[8pt] \frac{1}{2} \ln \left| \left(\frac{y}{x}\right)^2 - 1 \right| = \ln |x| + C \\[8pt] \text{Do } \frac{u^2 - 1}{u} = 0 \Leftrightarrow u = 1 \text{ hoặc } u = -1 \\[8pt] \Rightarrow \text{Phương trình (1) có 2 nghiệm kỳ dị là: } y = x \text{ và } y = -x \\[12pt] \textbf{Kết luận:} \\[4pt] \text{Nghiệm tổng quát: } \frac{1}{2} \ln \left| \left(\frac{y}{x}\right)^2 - 1 \right| = \ln |x| + C \quad (C \text{ là hằng số}) \\[6pt] \text{Nghiệm kỳ dị: } y = x; \, y = -x\)

**3. Pt tuyến tính**

**Bài 1: Giải phương trình vi phân sau: **

**xy’ - 2y = 2x4**

**Giải:**

Với x ≠ 0 ta có y’ - \(\frac{2}{x}\)y = 2x3

Đặt p(x) = \(\frac{2}{x}\); q(x) = 2x3

Nghiệm của phương trình là: y = (\(\int\)q(x).e\(\int\)p(x)dxdx+c).e-\(\int\)p(x)dx

= (\(\int\)2x3.\(e^{\int\frac{-2}{x}dx}\)dx+c).e\(\int\)\(\frac{2}{x}\)dx

= (\(\int\)2x3.e-2ln|x|dx+c).e2ln|x|

= (\(\int\)2x3.\(\frac{1}{x^2}\)dx+c)x2

= (\(\int\)2xdx+c)x2 = (x2+C)x2 ⇒ nghiệm của phương trình
