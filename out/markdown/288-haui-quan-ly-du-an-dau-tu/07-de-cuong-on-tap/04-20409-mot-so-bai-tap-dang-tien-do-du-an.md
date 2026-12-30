---
course_id: 288
course_title: "HaUI - Quản lý dự án đầu tư"
section_id: 8392
section_title: "Đề cương ôn tập"
lesson_id: 20409
title: "Một số bài tập dạng tiến độ dự án"
source_url: "https://www.onthiez.com/bai-tap/hoc-ly-thuyet.20409"
---
**Bài 1: **

| **Công việc** | **Công việc trước** | **Thời gian lạc quan (a)** | **Thời gian thường** | **Thời gian bi quan** |
| --- | --- | --- | --- | --- |
| A | - | 1 | 2 | 3 |
| B | - | 2 | 4 | 8 |
| C | B | 3 | 4 | 8 |
| D | A,C | 1 | 3 | 5 |
| E | B | 3 | 4 | 8 |

**Yêu cầu:**

1. Tính tình gian thực hiện dự án

2. Tính xác suất hoàn thành dự án trong 13 ngày

3. Tính time dự trữ tự do và toàn phần các cvc

4. Tính time dự trữ của sự kiện

**Lời giải **

### Bảng tổng hợp thông số các công việc:

| **Công việc** | **Công việc trước** | **a** | **m** | **b** | **Te​** | **ES** | **EF** | **LS** | **LF** | **TD** | **TP** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | – | 1 | 2 | 3 | 2 | 0 | 2 | 6,83 | 8,83 | 6,83 | 6,83 |
| B | – | 2 | 4 | 8 | 4,33 | 0 | 4,33 | 0,17 | 4,5 | 0 | 0,17 |
| C | B | 3 | 4 | 8 | 4,5 | 4,33 | 8,83 | 4,5 | 8,83 | 0 | 0 |
| D | A, C | 1 | 3 | 5 | 3 | 8,83 | 11,83 | 8,83 | 11,83 | 0 | 0 |
| E | B | 3 | 4 | 8 | 4,5 | 4,33 | 8,83 | 7,33 | 11,83 | 3 | 3 |

### **1) Công thức tính:**

-

Thời gian kỳ vọng:

\(T_e = \frac{a + 4m + b}{6}\)

-

Phương sai:

\(\sigma_{Cvc}^2 = \left(\frac{b - a}{6}\right)^2\)

**2) Sơ đồ mạng công việc (AOA) & Xác suất hoàn thành dự án:**

![image](../../../assets/288/1787884027-image_39510428.png)

Đi từ sự kiện đầu đến sự kiện cuối có các đường là:

-

Đường A - D = 2 + 3 = 5

-

Đường B - C - D = 4,33 + 4,5 + 3 = 11,83

-

Đường B - E = 4,33 + 4,5 = 8,83

Vậy B - C - D là đường găng và thời gian hoàn thành dự án là 11,83 ngày.

Ta có phương sai đường găng:

\(\sigma_{đường\ găng}^2 = \sigma_B^2 + \sigma_C^2 + \sigma_D^2 = 1 + \frac{25}{36} + \frac{4}{9} = \frac{77}{36}\)

=> \(\sigma_{đường\ găng} = \sqrt{\frac{77}{36}} = \frac{\sqrt{77}}{6}\)

Lại có chỉ số Z:

\(Z = \frac{S - D}{\sigma_{đường\ găng}} = \frac{13 - 11,83}{\frac{\sqrt{77}}{6}} = 0,8\)

Tra bảng phân phối chuẩn với Z = 0,8 ta được trị số 0,7881.

Vậy xác suất hoàn thành dự án trong 13 ngày là 78,81%.

###

### **4) Tính thời gian dự trữ của sự kiện:**

| **Sự kiện** | **Công việc trước** | **Thời gian** | **Chiều dài toàn tuyến tính đến ** | **Ej​** |  |
| --- | --- | --- | --- | --- | --- |
|  | **Gốc** | **Đỉnh** |  |  |  |
| – | 1 | – | – | 0 | 0 |
| B | 2 | 4,33 | 0 | 4,33 | 4,33 |
| A | 3 | 2 | 0 | 2 | 8,83 |
| C |  | 4,5 | 4,33 | 8,83 |  |
| D | 4 | 3 | 2 | 5 | 8,83 |
| E |  | 4,5 | 4,33 | 8,83 |  |

| **Sự kiện** | **Công việc trước** | **Thời gian** | **Chiều dài toàn tuyến tính đến ** | **Lj​** |  |
| --- | --- | --- | --- | --- | --- |
|  | **Gốc** | **Đỉnh** |  |  |  |
| 4 | – | – | – | 11,83 | 11,83 |
| 3 | D | 3 | 11,83 | 8,83 | 8,83 |
| 2 | C | 4,5 | 8,83 | 4,33 | 4,33 |
|  | E | 4,5 | 11,83 | 4,33 |  |
| 1 | A | 2 | 8,83 | 6,83 | 0 |
|  | B | 4,33 | 4,33 | 0 |  |

#### Bảng thời gian dự trữ của sự kiện:

| **Sự kiện** | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| **\(L_j\)** | 0 | 4,33 | 8,83 | 11,83 |
| **\(E_j\)** | 0 | 4,33 | 8,83 | 8,83 |
| **Thời gian dự trữ** | 0 | 0 | 0 | 3 |

 Vậy sự kiện 4 có thời gian dự trữ.

---

**Bài 2: **

| **Cvc** | **Time lạc quan** | **Time thường** | **Time bi quan** | **CVC TRC** |
| --- | --- | --- | --- | --- |
| A | 2 | 3 | 4 | Đ |
| B | 1 | 3 | 5 | Đ |
| C | 6 | 8 | 10 | SB |
| D | 5 | 7 | 9 | SB |
| E | 5 | 6 | 7 | SA |
| F | 3 | 5 | 7 | SC,E |
| G | 3 | 5 | 7 | SD,F |

1. Vẽ sơ đồ CPM/PERT, xác định đường găng của dự án. Những công việc nào là trọng tâm cần tập trung chỉ đạo?

2. Tính xác suất hoàn thành dự án trong 20 và 22 tuần.

3. Tính time dự trữ tự do và toàn phần các cvc

4. Tính time dự trữ của sự kiện

**Lời giải**

### BẢNG TỔNG HỢP THÔNG SỐ CÁC CÔNG VIỆC

| **Công việc** | **Công việc trước** | **a** | **m** | **b** | **Te​** | **ES** | **EF** | **LS** | **LF** | **TD** | **TP** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | Đ | 2 | 3 | 4 | 3 | 0 | 3 | 2 | 5 | 0 | 2 |
| B | Đ | 1 | 3 | 5 | 3 | 0 | 3 | 0 | 3 | 0 | 0 |
| C | B | 6 | 8 | 10 | 8 | 3 | 11 | 3 | 11 | 0 | 0 |
| D | B | 5 | 7 | 9 | 7 | 3 | 10 | 9 | 16 | 6 | 6 |
| E | A | 5 | 6 | 7 | 6 | 3 | 9 | 5 | 11 | 2 | 2 |
| F | C, E | 3 | 5 | 7 | 5 | 11 | 16 | 11 | 16 | 0 | 0 |
| G | D, F | 3 | 5 | 7 | 5 | 16 | 21 | 16 | 21 | 0 | 0 |

![image](../../../assets/288/1787885418-image_06f5999b.png)

Đi từ sự kiện đầu đến sự kiện cuối có các đường là:

-

Đường A - E - F - G = 3 + 6 + 5 + 5 = 19

-

Đường B - C - F - G = 3 + 8 + 5 + 5 = 21

-

Đường B - D - G = 3 + 7 + 5 = 15

=> Vậy đường găng là B - C - F - G và các công việc cần tập trung chỉ đạo là B, C, F, G.

####

#### **2) Tính xác suất hoàn thành dự án:**

Ta có công thức tính phương sai: \(\sigma_{Cvc}^2 = \left(\frac{b - a}{6}\right)^2 \)

\(\sigma_B^2 = \frac{4}{9} \quad ; \quad \sigma_C^2 = \frac{4}{9} \quad ; \quad \sigma_F^2 = \frac{4}{9} \quad ; \quad \sigma_G^2 = \frac{4}{9}\)

Thời gian hoàn thành dự án là 21 ngày.

- Tính chỉ số Z cho trường hợp 20 ngày:

\(Z = \frac{S - D}{\sigma_{đường\ găng}} = \frac{20 - 21}{\sqrt{\frac{4}{9} + \frac{4}{9} + \frac{4}{9} + \frac{4}{9}}} = -0,75\)

- Tính chỉ số Z cho trường hợp 22 ngày:

\(Z = \frac{S - D}{\sigma_{đường\ găng}} = \frac{22 - 21}{\sqrt{\frac{4}{9} + \frac{4}{9} + \frac{4}{9} + \frac{4}{9}}} = 0,75\)

Tra bảng xác suất phân phối chuẩn với Z = 0,75 ta được trị số 0,7734.

=> Vậy xác suất hoàn thành dự án trong 22 ngày là 77,34%.

=> Xác suất hoàn thành dự án trong 20 ngày là:

1 - 0,7734 = 0,2266 = 22,66%

####

#### **3) Tính thời gian dự trữ của sự kiện:**

| **Sự kiện** | **Công việc trước** | **Thời gian** | **Chiều dài toàn tuyến tính đến ** | **Ej​** |  |
| --- | --- | --- | --- | --- | --- |
|  | **Gốc** | **Đỉnh** |  |  |  |
| 1 | – | – | – | 0 | 0 |
| 2 | A | 3 | 0 | 3 | 3 |
| 3 | B | 3 | 0 | 3 | 3 |
| 4 | E | 6 | 3 | 9 | 11 |
|  | C | 8 | 3 | 11 |  |
| 5 | F | 5 | 9 | 14 | 14 |
|  | D | 7 | 3 | 10 |  |
| 6 | G | 5 | 14 | 19 | 19 |

#####

| **Sự kiện** | **Công việc sau** | **Thời gian** | **Chiều dài toàn tuyến tính đến Đỉnh** | **Chiều dài toàn tuyến tính đến Gốc** | **Lj​** |
| --- | --- | --- | --- | --- | --- |
| 6 | – | – | – | 21 | 21 |
| 5 | G | 5 | 21 | 16 | 16 |
| 4 | F | 5 | 16 | 11 | 11 |
| 3 | C | 8 | 11 | 3 | 3 |
|  | D | 7 | 16 | 9 |  |
| 2 | E | 6 | 11 | 5 | 5 |
| 1 | A | 3 | 5 | 2 | 0 |
|  | B | 3 | 3 | 0 |  |

##### Bảng thời gian dự trữ của sự kiện:

| **Sự kiện** | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| **\(L_j\)** | 0 | 5 | 3 | 11 | 16 | 21 |
| **\(E_j\)** | 0 | 3 | 3 | 11 | 14 | 19 |
| **Thời gian dự trữ của sự kiện** | 0 | 2 | 0 | 0 | 2 | 2 |

---

**Bài 3.**

| **Cvc** | **Cvc trc** | **Time lạc quan** | **Time bi quan** | **Time thường** |
| --- | --- | --- | --- | --- |
| A | - | 3 | 5 | 4 |
| B | - | 2 | 4 | 3 |
| C | - | 4 | 8 | 6 |
| D | A | 5 | 7 | 6 |
| E | A | 2 | 6 | 4 |
| F | B,E | 1.5 | 2.5 | 2 |
| G | C | 1 | 5 | 3 |
| H | D | 4 | 8 | 6 |
| I | G,F,H | 2 | 6 | 4 |
| K | D | 4 | 8 | 6 |
| L | I,K | 2 | 6 | 4 |

1. Vẽ sơ đồ CPM/PERT, xác định đường găng của dự án. Những công việc nào là trọng tâm cần tập trung chỉ đạo?

2. Tính xác suất hoàn thành dự án trong 25 tuần.

3. Tính time dự trữ tự do và toàn phần các công việc

4. Tính time dự trữ của sự kiện

**Lời giải**

# BẢNG TỔNG HỢP THÔNG SỐ CÁC CÔNG VIỆC

| **Công việc** | **Công việc trước** | **a** | **b** | **m** | **Te​​** | **ES** | **EF** | **LS** | **LF** | **TP** | **TD** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | – | 3 | 5 | 4 | 4 | 0 | 4 | 0 | 4 | 0 | 0 |
| B | – | 2 | 4 | 3 | 3 | 0 | 3 | 11 | 14 | 11 | 5 |
| C | – | 4 | 8 | 6 | 6 | 0 | 6 | 7 | 13 | 7 | 0 |
| D | A | 5 | 7 | 6 | 6 | 4 | 10 | 4 | 10 | 0 | 0 |
| E | A | 2 | 6 | 4 | 4 | 4 | 8 | 10 | 14 | 6 | 0 |
| F | B, E | 1,5 | 2,5 | 2 | 2 | 8 | 10 | 14 | 16 | 6 | 6 |
| G | C | 1 | 5 | 3 | 3 | 6 | 9 | 13 | 16 | 7 | 7 |
| H | D | 4 | 8 | 6 | 6 | 10 | 16 | 10 | 16 | 0 | 0 |
| I | G, F, H | 2 | 6 | 4 | 4 | 16 | 20 | 16 | 20 | 0 | 0 |
| K | D | 4 | 8 | 6 | 6 | 10 | 16 | 14 | 20 | 4 | 4 |
| L | I, K | 2 | 6 | 4 | 4 | 20 | 24 | 20 | 24 | 0 | 0 |

Đi từ sự kiện đầu đến sự kiện cuối có các đường là:

-

Đường A - D - H - I - L = 4 + 6 + 6 + 4 + 4 = 24

-

Đường A - D - K - L = 4 + 6 + 6 + 4 = 20

-

Đường A - E - F - I - L = 4 + 4 + 2 + 4 + 4 = 18

-

Đường B - F - I - L = 3 + 2 + 4 + 4 = 13

-

Đường C - G - I - L = 6 + 3 + 4 + 4 = 17

=> Đường A - D - H - I - L có độ dài lớn nhất, nên A - D - H - I - L là đường găng.

=> Các công việc cần tập trung chỉ đạo là A, D, H, I, L.

###

### **2) Tính xác suất hoàn thành dự án:**

Ta có công thức phương sai công việc:

\(\sigma_{Cvc}^2 = \left(\frac{b - a}{6}\right)^2 \Rightarrow \sigma_A^2 = \frac{1}{9}; \quad \sigma_D^2 = \frac{1}{9}; \quad \sigma_H^2 = \frac{4}{9}; \quad \sigma_I^2 = \frac{4}{9}; \quad \sigma_L^2 = \frac{4}{9}\)

\(\Rightarrow \sigma_{đường\ găng}^2 = \frac{1}{9} + \frac{1}{9} + \frac{4}{9} + \frac{4}{9} + \frac{4}{9} = \frac{14}{9}\)

\(\rightarrow \sigma_{đường\ găng} = \frac{\sqrt{14}}{3}\)

Chỉ số Z: \(Z = \frac{S - D}{\sigma_{đường\ găng}} = \frac{25 - 24}{\frac{\sqrt{14}}{3}} = 0,8\)

Tra bảng xác suất tích lũy của phân phối chuẩn với Z = 0,8 ta được trị số 0,7881.

=> Vậy xác suất để dự án hoàn thành trong 25 tuần là 78,81%.

### **3) Tính thời gian dự trữ của sự kiện:**

| **Sự kiện** | **Công việc trước** | **Thời gian** | **Chiều dài toàn tuyến tính đến ** | **Ej​** |  |
| --- | --- | --- | --- | --- | --- |
|  | **Gốc** | **Đỉnh** |  |  |  |
| 1 | – | – | – | 0 | 0 |
| 2 | A | 4 | 0 | 4 | 4 |
| 3 | C | 6 | 0 | 6 | 6 |
| 4 | D | 6 | 4 | 10 | 10 |
| 5 | E | 4 | 4 | 8 | 8 |
|  | B | 3 | 0 | 3 |  |
| 6 | H | 6 | 10 | 16 | 16 |
|  | F | 2 | 8 | 10 |  |
|  | G | 3 | 6 | 9 |  |
| 7 | K | 6 | 10 | 16 | 20 |
|  | I | 4 | 16 | 20 |  |
| 8 | L | 4 | 20 | 24 | 24 |

| **Sự kiện** | **Công việc trước** | **Thời gian** | **Chiều dài toàn tuyến tính đến ** | **Lj​** |  |
| --- | --- | --- | --- | --- | --- |
|  | **Gốc** | **Đỉnh** |  |  |  |
| 8 | – | – | – | 24 | 24 |
| 7 | L | 4 | 24 | 20 | 20 |
| 6 | I | 4 | 20 | 16 | 16 |
| 5 | F | 2 | 16 | 14 | 14 |
| 4 | K | 6 | 20 | 14 | 10 |
|  | H | 6 | 16 | 10 |  |
| 3 | G | 3 | 16 | 13 | 13 |
| 2 | D | 6 | 10 | 4 | 4 |
|  | E | 4 | 14 | 10 |  |
| 1 | A | 4 | 4 | 0 | 0 |
|  | B | 3 | 14 | 11 |  |
|  | C | 6 | 13 | 7 |  |

#### Bảng thời gian dự trữ của sự kiện:

| **Sự kiện** | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **\(L_j\)** | 0 | 4 | 13 | 10 | 14 | 16 | 20 | 24 |
| **\(E_j\)** | 0 | 4 | 6 | 10 | 8 | 16 | 20 | 24 |
| **Thời gian dự trữ của sự kiện** | 0 | 0 | 7 | 0 | 6 | 0 | 0 | 0 |

=> Vậy chỉ có sự kiện 3 và sự kiện 5 có thời gian dự trữ.

![image](../../../assets/288/1787919136-image_79aedc10.png)
