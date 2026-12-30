---
course_id: 285
course_title: "HaUI - Giải tích"
section_id: 8244
section_title: "Chương 1: Hàm nhiều biến"
lesson_id: 8246
title: "Hướng dẫn giải bài tập"
source_url: "https://www.onthiez.com/bai-tap/hoc-ly-thuyet.8246"
---
**BÀI TẬP **

**Bài 1: Tính đạo hàm riêng cấp 1 của các hàm sau**

**a, z = f(x,y) = x3 + 3xy2 +y4**

**b, z = f(x,y) = sin(xy2) +ln(x2)**

**c, z = f(x,y) = cos(xy3) - exy2**

**GIẢI **

** a, z = f(x,y) = x3 + 3xy2 +y4**

 *f 'x* = 3x2 + 3y2

*f 'y= 6xy* + 4y3

**b, z = f(x,y) = sin(xy2) +ln(x2)**

**\(f'_x = (x y^2)'_x \cdot \cos(x y^2) + \frac{(x^2)'_x}{x^2} \\[12pt] f'_x = y^2 \cos(x y^2) + \frac{2x}{x^2} \\[12pt] f'_x = y^2 \cos(x y^2) + \frac{2}{x}\) **

** ****\(\begin{aligned} f'_y &= (xy^2)'_y \cdot \cos(xy^2) + [\ln(x^2)]'_y \\[12pt] f'_y &= 2xy \cos(xy^2) + 0 \\[12pt] f'_y &= 2xy \cos(xy^2) \end{aligned}\)**

**c, z = f(x,y) = cos(xy3) - exy2**

*f 'x *= (xy3)x . (-sin(xy3)) - (xy2)' x exy2

 = -y3sin(xy3) - y2exy2

*f ' y *= -3xy2.sin(xy3) - 2xyexy2

**Bài 2: Tính đạo hàm riêng cấp 2 của các hàm sau **

**a, z= f(xy) = x3 - 3xy2 + y4**

**b, z=f(x,y) = x3y + sin(x2y)**

**GIẢI**

**a, z= f(xy) = x3 - 3xy2 + y4**

*f ' x*= 3x2 - 3y2

*f ''x2* = 6x

*f 'y*= -6xy + 4y3

*f ''y2* = -6x + 12y2

*f ''xy* = - 6y

*f ''yx* = - 6y

**b, z=f(x,y) = x3y + sin(x2y)**

*f 'x* = 3x2y + 2xycos(x2y)

*f ''x2* = 6xy + 2ycos(x2y) + 2xy(cos(x2y))’

 = 6xy + 2ycos(x2y) - 4x2y2sin(x2y)

\(f'_y = x^3 + \cos(x^2 y) \cdot (x^2 y)'_y = x^3 + x^2 \cos(x^2 y) \)

\(f''_{y^2} = -x^4 \sin(x^2 y)\)

 *f ''xy* = 3x2 + 2xcos(x2y) - 2x3ysin(x2y)

\(f''_{yx} = 3x^2 + 2x \cos(x^2 y) - 2x^3 y \sin(x^2 y)\)

**Bài 3: Tìm cực trị z = f(x,y) = x3 + y3 - 9xy**

\(\begin{array}{l} \left\{ {\begin{array}{*{20}{c}} {f{'_x} = 0}\\ {f{'_y} = 0} \end{array} \Leftrightarrow } \right.\left\{ {\begin{array}{*{20}{c}} {3{x^2} - 9y = 0}\\ {3{y^2} - 9x = 0} \end{array} \Leftrightarrow \left\{ {\begin{array}{*{20}{c}} {{x^2} - 3y = 0(1)}\\ {{y^2} - 3x = 0(2)} \end{array}} \right.} \right.\\ \Rightarrow {x^2} - 3y - {y^2} + 3x = 0\\ \Leftrightarrow {x^2} - {y^2} + 3\left( {x - y} \right) = 0\\ \Leftrightarrow \left( {x - y} \right)\left( {x + y + 3} \right) = 0\\ \Leftrightarrow \left\{ {\begin{array}{*{20}{c}} {x = y}\\ {x + y + 3 = 0} \end{array}} \right. \end{array} \)

Với x= y thay vào (1) ta có x2 - 3x = 0 \( \Leftrightarrow \left\{ {\begin{array}{*{20}{c}} {x = 0}\\ {x = 3} \end{array} \Rightarrow \left\{ {\begin{array}{*{20}{c}} {y = 0}\\ {y = 3} \end{array}} \right.} \right. \)

Điểm dừng M1 (0,0), M2(3,3)

Với y = -(x+3) thay vào (1) có x2 + 3x + 9 =0 (vô nghiệm)

Đặt A = *f ''x2*  = 6x ; B = *f ''xy** = -9*; C = *f ''y2* = 6y

Với M1(0,0) ⇒ A = 0 , B = -9 , C =0

⇒ B2 - AC = (-9)2 - 0.0 = 81>0

⇒ M1(0,0) không là cực trị

Với M2(3,3) ⇒ A =18 , B = -9 , C =18

B2 - AC = -243 < 0

⇒ M2 là điểm cực tiểu

⇒ z cực tiểu = 33 + 33 - 9.3.3 = -27

**Bài 4: Tìm cực trị z = f(x,y) = x+2y với điều kiện x2 + y2 =5 **

Đặt g(x,y) = x2 +y2 - 5

Lập lagrange

L(x,y, *⋋*) = x +2y + *⋋*(x2 + y2 -5)

Tìm điểm dừng, xét hệ

\(\left\{ {\begin{array}{*{20}{c}} {L{'_x} = 0}\\ {L{'_y} = 0}\\ {L{'_\lambda } = 0} \end{array} \Leftrightarrow \left\{ {\begin{array}{*{20}{c}} {1 + 2\lambda x = 0(1)}\\ {2 + 2\lambda y = 0(2)}\\ {{x^2} + {y^2} - 5 = 0(3)} \end{array}} \right.} \right.\)

Từ (1) và (2) ta có \(x = \frac{{ - 1}}{{2\lambda }},y = \frac{{ - 1}}{\lambda }\)

Thay vào (3) ta được: \({\left( {\frac{{ - 1}}{{2\lambda }}} \right)^2} + {\left( {\frac{{ - 1}}{\lambda }} \right)^2} - 5 = 0\)

=>*⋋*2 = 1/4 ⇒ *⋋* = \(\pm\) 1/2

Với *⋋* = 1/2 ⇒ x= -1 , y = -2 ⇒ M1(-1,-2)

*⋋* = -1/2 ⇒ x = 1, y = 2 ⇒ M2(1,2)

Thay vào det H =2.*g '**x*.* g '**y* . *L ''**xy* - (*g '**x*)2 . *L ''**y**2* - (* g'**y*)2 . *L ''**x**2*

Với g'x = 2x ; g'y = 2y ; L’xy = 0 ; L’’y2 = L’’x2 = 2*⋋*

⇒ detH = -8*⋋*(x2 + y2)

M1(-1,-2), *⋋* = 1/2 => detH = -20 < 0

M1 là điểm cực tiểu, z cực tiểu = -5 (thay vào f(x,y))

M là điểm cực đại => Z = 5

**Bài 5: Một hãng sản xuất 2 loại sản phẩm với hàm cầu **

Q1 = 20 - p1

Q2 = 37 - 1/2p2

Chi phí hàng bỏ ra: C = Q12 + Q1Q2 + Q22 + 15

Hãy xác định cơ cấu sản phẩm sản xuất (Q1 , Q2) là giá bán để hàng đạt lợi nhuận

**GIẢI**

*π = *(20 - Q1)Q1 + (74 - 2Q2)Q2 - (Q12 + Q1Q2 + Q22 + 15)

*π = *20Q1 -  Q12 + 74Q2 - 2Q22 - Q12 - Q1Q2 - Q22 - 15

Trong đó:

\(\left\{ {\begin{array}{*{20}{c}} {{p_1} = 20 - {Q_1}}\\ {{p_2} = 74 - 2{Q_2}} \end{array}} \right. \)

Xét hệ:

\(\left\{ {\begin{array}{*{20}{c}} {\pi {'_{{Q_1}}} = 0}\\ {\pi {'_{{Q_2}}} = 0} \end{array}} \right. \Rightarrow \left\{ {\begin{array}{*{20}{c}} {20 - 2{Q_1} - 2{Q_1} - {Q_2} = 0(1)}\\ {74 - 4{Q_2} - {Q_1} - 2{Q_2} = 0(2)} \end{array}} \right. \)

Ta lấy (2) - (1)

\( \Rightarrow \left\{ {\begin{array}{*{20}{c}} { - 4{Q_1} - {Q_2} = - 20}\\ { - 6{Q_2} - {Q_1} =- 74} \end{array}} \right. \Leftrightarrow \left\{ {\begin{array}{*{20}{c}} {{Q_1} = 2}\\ {{Q_2} = 12} \end{array} \Rightarrow \left\{ {\begin{array}{*{20}{c}} {{p_1} = 18}\\ {{p_2} = 50} \end{array}} \right.} \right. \)

Đặt A = -4 ; B = - 1 ; C = -6

⇒ B2  - AC = -23 <0

=> *π cực đại = 449 tại (2,12) và (18,50)*
