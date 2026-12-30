---
course_id: 285
course_title: "HaUI - Giải tích"
section_id: 8247
section_title: "Chương 2: Phương trình vi phân"
lesson_id: 8248
title: "Mindmap, lý thuyết trọng tâm"
source_url: "https://www.onthiez.com/bai-tap/hoc-ly-thuyet.8248"
---
**

![image](../../../assets/285/ad-4nxfuqi1nr1my7-yglikhcmqrtede9yi6upr-l9wpuh6j_404800bf.png)

**

**CHƯƠNG 2: PHƯƠNG TRÌNH VI PHÂN**

**2.1. Đại cương về phương trình vi phân**

***2.1.1. Định nghĩa ***

Phương trình vi phân tuyến tính tổng quát là phương trình có dạng:

F(x,y,y’,y”,….,y(n)) = 0 (1)

Trong đó y =f(x) là hàm cần tìm

y,y’,y”,….,y(n) là đạo hàm các cấp tương ứng

Nghiệm tổng quát của phương trình (1) co dạng

y= *φ(x,C0) là một nghiệm riêng *

![image](../../../assets/285/1733927206-image-20241211212646-2_660a8c53.png)

***2.1.2. Một số phương trình vi phân cấp một thường gặp ***

**a. Phương trình với biến số phân ly **

Là phương trình có dạng f(x)dx=g(y)dy

Cách giải: \(\int f(x)dx=\int g(y)dy \)

**b. Phương trình thuần nhất ( phương trình đẳng cấp) **

là phương trình có dạng: y’ =f(\(\frac{y}{x}\)*)*

Cách giải: đặt \(\frac{y}{x}\) = u ; u là hàm của biến x

⇒ y = ux ⇒ y’ = u’x+u

Ta có y’ = f(u) ⇒ u’x + u = f(u)

⇔ u’x = f(u) - u

Nếu f(u) - u *≠* 0

 \(\Rightarrow\frac{du}{dx}.x=f(u)-u \\ \frac{du}{f(u)-u}=\frac{dx}{x} \\ \int \frac{du}{f(u)-u}=\int \frac{dx}{x}\)

Ln|x| = *φ(u) + C*

⇒ x = *eφ(u) + C *= C*eφ(u) * = C*e**φ(\(\frac{u}{x}\)**)* ⇒ nghiệm của phương trình

Nếu f(u) - u = 0

Nếu u’x =0 ⇒ u’ = 0 ⇒ u = c ⇒nghiệm của phương trình

y=cx

**c. Phương trình tuyến tính cấp 1 **

là phương trình có dạng: y’ + p(x)y = q(x)

Nếu q(x) = 0 ⇒ phương trình vi phân thuần nhất

Nếu q(x) *≠* 0 ⇒ phương trình vi phân không thuần nhất

Nghiệm của phưng trình là:

y= (\(\int\)*q(x).**e\(\int\)**p(x)dx**dx + C-\(\int\)**e**-p(x)dx*

**2.2. Phương trình vi phân cấp 2 **

***2.2.1. Phương trình vi phân cấp 2 hệ số hằng ***

- là phương trình có dạng: y’’ + p.y’ + q.y = f(x) (1)

Trong đó: p,q là hằng số

+ Nếu f(x) = 0 ⇒ phương trình thuần nhất

+ Nếu f(x)*≠*

![image](../../../assets/285/1733927211-image-20241211212646-16_d43b9d1c.png)

 0⇒ phương trình vi phân không thuần nhất

- Cách giải phương trình (1)

+ Bước 1: tìm nghiệm tổng quát của phương trình thuần nhất

y’’ + p.y’ +q.y =0

- Xét phương trình đặc trưng

k2 + p.k + q =0 (2)

+ Nếu phương trình (2) có 2 nghiệm phân biệt là k1, k2 thfi nghiệm tổng quá của phương trình thuần nhất là:

y= C1ek1x + C2ek2x (c1, c2 là hằng số)

+ Nếu phương trình (2) có nghiệm kép ⇒ nghiệm tổng quát của phương trình thuần nhất là:

y=(C1x + C2) ek1x

+ Nếu (2) có 2 nghiệm phức liên hợp

k1 = *φ + βi*; k2 = *φ - βi*

Thì nghiệm của phương trình thuần nhất là:

y= *eφx(C1cosβ+C2sinβx)*

+ Bước 2: Tìm 1 nghiệm riêng

TH1: f(x) = *eφx*Pn(x)

- Nếu *φ không phải là nghiệm của (2) thì nghiệm riêng có dạng *

y=*eφx*Qn(x)

- Nếu *φ* là nghiệm đơn của (2) thì nghiệm riêng có dạng

y=*xeφx*Qn(x)

⇒ nghiệm của phương trình là: y = y + Y ( nghiệm của Bước 1 + nghiệm của Bước 2)

TH2: f(x) = *e**φx* . [Pn(x) cos *βx + Pm(x) sinβx*]

- nếu *φ±βi* không là nghiệm của phương trình đặc trưng thì nghiệm riêng có dạng

Y = *e**φx*[Qt(x)cos*βx + Rt(x) sinβx*]
