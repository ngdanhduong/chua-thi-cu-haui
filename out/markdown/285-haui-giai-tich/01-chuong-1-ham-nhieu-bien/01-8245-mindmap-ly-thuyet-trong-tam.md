---
course_id: 285
course_title: "HaUI - Giải tích"
section_id: 8244
section_title: "Chương 1: Hàm nhiều biến"
lesson_id: 8245
title: "Mindmap, lý thuyết trọng tâm"
source_url: "https://www.onthiez.com/bai-tap/hoc-ly-thuyet.8245"
---
![image](../../../assets/285/1742888674-image_5eec1b6d.png)

**CHƯƠNG 1: HÀM NHIỀU BIẾN**

**1.1. Hàm nhiều biến số**

***1.1.1. Khái niệm ***

**- Tập hợp Rn: **

+ Kí hiệu Rn = {(x1,x2,….,xn)| xi *∈ *R} là tập hợp các bộ có số thứ tự của số thực

 + Khi n = 1 thì R1 là tập hợp các số thực R

 + Khi n = 2 thì R2 là tập hợp các điểm trên mặt phẳng có tọa độ (x,y)

 + Khi n = 3 thì R3 là tập hợp các điểm trong không gian có tọa độ (x,y,z)

**- Khoảng cách**

+ Khoảng cách giữa 2 điểm M (x1,x2, ….., xn); N(y1,y2,….,yn) trong không gian Rn là một số thực

d(M,N) \(= \sqrt{(x_1 - y_1)^2 + (x_2 - y_2)^2 + \ldots + (x_n - y_n)^2}\)

Với mọi điểm M,N.P trong Rn, ta có:

+d(M,N) *≥* 0 và d(M,N) = 0 ⇔ M *≡ N*

+ d(M,N) = d(N,M)

+ d(M,N) *≤ * d(M,P) + d(P,N)

***1.1.2. Hàm nhiều biến ***

- Khái niệm

+ Cho tập hợp D*⊂* R2 và điểm M(x,y)*∈ D*

Hàm số hai biến số là một quy tắc f cho tương ứng mỗi điểm M(x,y) *∈*

![image](../../../assets/285/1733923393-image-20241211202315-65_ae5c4bbf.png)

 D với một và chỉ một giá trị z = f(x,y)

Vậy hàm số hai biến chính là ánh xạ: d: D *→* R

Kí hiệu: z =f(x,y) hoặc z=f(M)

Miền xác định của hàm hai biến zf(x,y)=f(M) là tập hợp những điểm M(x,y) sao cho biểu thức f(x,y) có nghĩa

⇒ Kí hiệu hàm hai biến: f(x,y) hay z=f(x,y)

***1.1.3. Các mô hình hàm số trong phân tích kinh tế ***

**- Hàm cung và hàm cầu **

+Hàm cung: Qx=S(p)

+ Hàm cầu: Qd=D(p)

**- Hàm sản xuất**

Q=f(L)

Trong đó:

+ K không đổi

+ L là lượng lao động được sử dụng

+ Q là mức sản lượng tương ứng

**- Hàm doanh thu, hàm chi phí, hàm lợi nhuận **

+ Hàm doanh thu: hàm số biểu diễn sự phụ thuộc của tổng doanh thu (R) vào sản lượng (Q): R=R(Q)

+Hàm chi phí: là hàm số biểu diễn sự phụ thuộc của tổng chi phí sản xuất (C) vào sản lượng(Q): C=C(Q)

+ Hàm lợi nhuận: là hàm số biểu diễn sự phụ thuộc của tổng lợi nhuận (*π) *vào sản lượng (Q). Hàm lợi nhuận có thể xác định thông qua hàm chi phí và hàm doanh thu: *π=R(Q) - C(Q)*

**1.2. Đạo hàm riêng **

***1.2.1. Đạo hàm riêng cấp 1 ***

**- Khái niệm: **

Cho hàm số f(x,y) xác định trên miền D *⊂ *R2 điểm M0(x0,y0) *∈ D *

Cố định y0, nếu hàm số f(x,y0) có đạo hàm tại điểm x=x0 thì ta gọi đạo hàm đó là đạo hàm riêng theo biến x của hàm số f(x,y) tại điểm M0(x0,y0)

Ký hiệu: \(f'(x_0,y_0)\) hay \(\frac{\partial f}{\partial x}(x_0,y_0)\)

Vậy: \(f'(x_0,y_0)=\frac{f(x,y_0)-f(x_0,y_0)}{x-x_0}\)

Chú ý:

- Đạo hàm riêng của hàm n biến được định nghĩa tương tự

- Khi tính đạo hàm riêng theo biến số nào ta chỉ việc coi các biến số khác không đổi, rồi lấy đạo hàm theo biến số đó như lấy đạo hàm với hàm số một biến

***1.2.2. Đạo hàm riêng cấp 2***

- Định nghĩa

Đạo hàm riêng (nếu có) của hàm số *\(f'_x\)(x,y)*, *\(f'_y\)(x,y)* được gọi là đạo hàm riêng cấp hai của f(x,y)

**1.3. Vi Phân **

***1.3.1. Vi phân cấp 1***

**- Số gia của hàm số **

Cho hàm số f(x,y) xác định trong lân cận S(M0,*ε)* của điểm M(x0,y0). Cho một số gia *∆x *và y một số gia *∆y*, khi đó hàm số f(x,y) có số gia tương ứng là:

*∆*f=f(x0|*∆*x,y0|*∆*y) - f(x0,y0)

**- Định nghĩa**

Nếu trong lân cận S(M0,*ε)* với các số gia *∆*x, *∆*y mà số gia tương ứng cố thể viết:

*∆*f=A*∆*x + B*∆*y + 0(r), r \(= \sqrt{(\Delta x)^2 + (\Delta y)^2}\)

Trong đó A,B là những số chỉ phụ thuộc vào điểm M0(x0,y0) và hàm f(x,y) không phụ thuộc vào *∆*x,*∆*y thì đại lượng A.*∆*x + B*∆*y được gọi là vi phân của hàm số f(x,y) tại điểm M0(x0,y0)

Ký hiệu df(M0)= A.*∆*x + B*∆*y

***1.3.2. Vi phân cấp 2***

Df(x,y) =

![image](../../../assets/285/1733923394-image-20241211202315-95_914ccbf8.png)

dx +

![image](../../../assets/285/1733923394-image-20241211202315-96_5c5985f8.png)

dy

Vi phân của df(x,y) khi coi dx,dy là những hằng số nếu tồn tại, được gọi là vi phân cấp hai của hàm số f(x,y)

Kí hiệu: d2f(x,y)

**1.4. Cực trị của hàm nhiều biến**

***1.4.1. Cực trị không có điều kiện ***

**Bài toán: Tìm cực trị z = f(x,y) trên D **

- Bước 1: Tìm điểm dừng (Xét hệ)

*\(\left\{ {\begin{array}{*{20}{c}} {f{'_x} = 0}\\ {f{'_y} = 0} \end{array} \Rightarrow } \right. \) tọa độ điểm dừng M(x**0**,**y**0)*

- Bước 2: Đặt A = \(f''_{x^2}\) ; B = \(f''_{xy}\) ; C =* \(f''_{y^2}\)*

Bảng dấu

                                 | **B2-AC** | **A** | **Kết luận điểm M** |
| --- | --- | --- |
| - | - | M là điểm cực đại |
| - | + | M là điểm cực tiểu |
| + |  | M không là cực trị |
| 0 |  | Chưa kết luận M |

***1.4.2. Cực trị có điều kiện ***

**Bài toán: tìm cực trị z =f(x,y) với điều kiện g(x,y)=0**

- Bước 1: lập hàm lagranye

L(x,y,*⋋) = f(x,y) + ⋋g*(x,y)

*⋋*: nhân tử lagrange

- Bước 2: Tìm điểm dừng bằng việc xét hệ

*\(\left\{ {\begin{array}{*{20}{c}} {L{'_x} = 0}\\ \begin{array}{l} L{'_y} = 0\\ L{'_\lambda } \end{array} \end{array} \Rightarrow } \right. \) tọa độ điểm dừng M(**x**0**,**y**0)*

- Bước 3: Xét

Det H= \(2.g'_x.g' _y.L''_{xy}-(g'_x)^2.L''_{y^2}-(g'_y)^2.L''_{x^2}\)

+ Nếu det H > 0 thì M là điểm cực đại

+ Nếu det H < 0 thì M là điểm cực tiểu

+ Nếu det H = 0 thì chưa kết luận M

***1.4.3. Ứng dụng của cực trị hàm nhiều biến cho bài toán tối ưu trong kinh tế ***

Một số kí hiệu:

+ pi: giá thị trường của sản phẩm thứ I

+ qi: số lượng của sản phẩm thứ I

+ c= c(Q1,Q2) hàm chi phí tính theo số lượng sản phẩm

+ Hàm lợi nhuận *π* = p1Q1 + p2Q2 - C(Q1Q2)
