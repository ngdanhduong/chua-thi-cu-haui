---
course_id: 285
course_title: "HaUI - Giải tích"
section_id: 8256
section_title: "Đề cương ôn tập"
lesson_id: 8260
title: "Dạng 4: Bài toán lãi suất sử dụng phương trình sai phân"
source_url: "https://www.onthiez.com/bai-tap/hoc-ly-thuyet.8260"
---
**Bài 1**: Bác Minh gửi tiết kiệm vào ngân hàng 100.000.000đ theo lãi suất 0,7%/tháng. Tính cả vốn lẫn lãi bác có được sau 8 tháng

**Giải**

+ T0 là số tiền gửi ban đầu: T0 = a

+ T1 là số tiền gửi sau 1 tháng: T1 = T0 + rT0

+ T2 là số tiền gửi sau 2 tháng: T2 = T1 + rT1

….

+ Tn+1 là số tiền gửi sau n+1 tháng: Tn+1 = Tn + rTn

Bài toán dẫn đến việc thiết lập phương trình sai phân thuần nhất sau:

Tn+1 – (1+r).Tn = 0, T0 = a

Xét pt đặc trưng: *⋋* - (1+r) = 0

*⇒ ⋋* = 1+r

Nghiệm tổng quát: Tn = C.(1+r)n

T0 = a ⇒ C = a

⇒ T(n) = a.(1+r)n

Áp dụng vào bài toán với a = 100.000.000, r = 0,7%, n=8

⇒ \(T_8 = 100.000.000 \times (1 + 0{,}7\%)^8 = 105.739.138\)

Vậy số tiền bác có được sau 8 tháng là 105.739.138 đ

**Bài 2: **

Một người muốn sau 5 năm có 1 tỷ đồng để mua ô tô. Hỏi người đó phải gửi ngân hàng mỗi tháng (số tiền như nhau) là bao nhiêu? Biết lãi suất mỗi tháng là 0,5%.

Để giải ví dụ này ta làm theo các bước sau:

Thiết lập phương trình sai phân.

Giải phương trình sai phân đó.

Áp dụng để tính kết quả cần tìm
 **Giải**

- Đầu tháng thứ 1, người đó gửi vào ngân hàng số tiền là: a
- Sau tháng thứ 1, người đó có số tiền là: T1​=a+ra=a(r+1)
- Gọi số tiền người đó có được sau tháng thứ n là: Tn​
- Khi đó, số tiền người đó có được sau tháng thứ n+1 là: Tn+1​=Tn​+a+(Tn​+a)r

Bài toán đưa về việc giải phương trình sai phân: Tn+1​−(1+r)Tn​=a(1+r)(1),T1​=a(1+r)

+ Xét phương trình thuần nhất: Tn+1​−(1+r)Tn​=0

Phương trình đặc trưng: λ−(1+r)=0⇔λ=1+r

Nghiệm tổng quát của phương trình thuần nhất: \(\bar{T}_n = C(1 + r)^n\)

+ Xét vế phải f(n)=a(1+r)⇒α=1,m=0 α=1 không là nghiệm của phương trình đặc trưng nên nghiệm riêng của (1) có dạng: T(n)=A

Thay T(n)=A,T(n+1)=A vào (1) ta được: A−(1+r)A=a(1+r) \(\Rightarrow A = -\frac{a(1 + r)}{r}\)

Nghiệm riêng là: \(T_n = -\frac{a(1 + r)}{r}\)

\(\text{Nghiệm tổng quát của (1):} \\\ T_n = -\frac{a(1 + r)}{r} + C(1 + r)^n \\\ \text{Từ điều kiện: } T_1 = a(1 + r) \text{ ta tính được } C: \ C(1 + r)^1 - \frac{a(1 + r)}{r} = a(1 + r) \Rightarrow C = a + \frac{a}{r} = a\left(\frac{r + 1}{r}\right) \\\)

\(\text{Vậy, nghiệm cần tìm là:} \\\ T_n = \frac{a}{r}\left[(1 + r)^n - 1\right](r + 1) \\\ \text{Áp dụng vào bài với: } T_n = 1.000.000.000,\, n = 60,\, r = 0{,}5\% = 0{,}005 \\\ \text{Ta có:} \\\ 1.000.000.000 = \frac{a}{0{,}005}\left[(1{,}005)^{60} - 1\right] \cdot 1{,}005 \Rightarrow a \approx 14.261 \)

**Áp dụng vào bài với: T(n)=109,n=60,r=0.5%=0.005 **

**Ta có: 109=0.005a​((1.005)60−1)1.005⇒a≈14261494**

**Vậy để có số tiền 1 tỷ sau 5 năm thì mỗi tháng người này phải gửi khoảng 14261494 đồng vào ngân hàng.**

**Bài 3: **Một người gửi tiết kiệm 100.000.000 đồng vào một ngân hàng theo mức kỳ hạn 6 tháng với lãi suất 0.65% một tháng.

**a.** Hỏi sau 10 năm, người đó nhận được bao nhiêu tiền cả vốn lẫn lãi. Biết rằng người đó không rút lãi suất ở tất cả các định kỳ trước đó.

**b.** Nếu cũng với số tiền trên, người đó gửi tiết kiệm theo mức kỳ hạn 3 tháng với lãi suất 0.63% một tháng thì sau 10 năm người đó nhận được bao nhiêu tiền cả vốn lẫn lãi. Biết rằng người đó không rút lãi suất ở tất cả các định kỳ trước đó.

**Bài làm**

Gọi T0​ là số tiền gửi ban đầu: T0​=a

T1​ là số tiền có được sau 1 kỳ hạn: T1​=T0​+rT0​

T2​ là số tiền có được sau 2 kỳ hạn: T2​=T1​+rT1​

Tương tự Tn+1​ là số tiền có được sau n+1 kỳ hạn: Tn+1​=Tn​+rTn​

Bài toán dẫn đến việc thiết lập phương trình sai phân cấp 1 thuần nhất sau:

Tn+1​−(1+r)Tn​=0,T0​=a

Phương trình đặc trưng: λ−(1+r)=0⇔λ=1+r

\(\text{Nghiệm tổng quát: } T_n = C(1 + r)^n \\ \text{Từ điều kiện ban đầu } T_0 = a \Rightarrow C = a. \\ \text{Từ đây ta được công thức tổng quát:} \\\ T_n = a(1 + r)^n \)

a) 10 năm là 20 kỳ hạn ⇒n=20

Lãi suất theo định kỳ 6 tháng là r=0.65%×6=3.9%=0.039

Vậy sau 10 năm, người đó nhận được số tiền cả vốn lẫn lãi là:

\(T_{20} = 100.000.000 \times (1 + 0{,}039)^{20} \approx 214.936.885 \text{ (đồng)}\)

b) 10 năm là 40 kỳ hạn ⇒n=40

Lãi suất theo định kỳ 3 tháng là r=0.63%×3=1.89%=0.0189

Vậy sau 10 năm, người đó nhận được số tiền cả vốn lẫn lãi là:

\(T_{40} = 100.000.000 \times (1 + 0{,}0189)^{40} \approx 211.476.682 \text{( đồng)}\)

**Bài 4:** Anh Nam gửi tiết kiệm 200 triệu đồng vào một ngân hàng theo kỳ hạn một quý với lãi suất 1.9% một quý. Hỏi thời gian nhanh nhất là bao lâu để anh Nam có được 360 triệu đồng tính cả vốn lẫn lãi?

**Giải**

- Thiết lập phương trình sai phân và tìm nghiệm tổng quát ⇒\(T_n = a(1 + r)^n\)
- Từ giả thiết ta cần tìm n là số tự nhiên nhỏ nhất thỏa mãn \(a(1 + r)^n\) ≥ 360 ⇔ \(200(1+0.019)^n\)≥360 ⇔ n ≥ log1.019​1.8 ≈ 31.229 ⇒ n=32

Vậy anh Nam phải gửi ngân hàng ít nhất là 32 quý, tương đương 8 năm.
