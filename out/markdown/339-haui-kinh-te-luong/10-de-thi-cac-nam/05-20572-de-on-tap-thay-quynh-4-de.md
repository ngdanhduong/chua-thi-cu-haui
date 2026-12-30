---
course_id: 339
course_title: "HaUI - Kinh tế lượng"
section_id: 10747
section_title: "Đề thi các năm"
lesson_id: 20572
title: "Đề ôn tập thầy Quỳnh (4 đề)"
source_url: "https://www.onthiez.com/bai-tap/hoc-ly-thuyet.20572"
---
**ĐỀ SỐ 1**

Khảo sát sự liên hệ một cửa hàng bán bánh cho thấy mối liên hệ giữa doanh thu bánh bán ra Y (đơn vị: triệu đồng) theo giá bán ra của sản phẩm X2​ (đơn vị: triệu đồng) và chi phí marketing X3​ (đơn vị: triệu đồng) với α=5% thu được kết quả của mô hình hồi quy bội được cho trong bảng sau. *(Các kết quả lấy 3 chữ số thập phân).*

                                                                | **Dependent Variable: Y** | **Method: Least Squares** |  |  |  |
| --- | --- | --- | --- | --- |
| **Sample** | 1 - 15 |  |  |  |
| **Included Observations** | 15 |  |  |  |
| **Regressor** | **Coefficient** | **Std. Error** | **t-Statistic** | **Prob.** |
| C | ? ? ? | 1.345 0.189 0.276 | 29.833 -3.693 5.478 | 0.000 0.003 0.000 |
| \(X_2\) |  |  |  |  |
| \(X_3\) |  |  |  |  |
| R-squared | 0.970 | Mean Dependent Var | 60.200 |  |
| R Bar-squared | ? | Residual Sum of Squares |  |  |
| S.D. Dependent Var |  | Total Sum of Squares |  |  |
| S.E. of Regression | 1.748 | Explained Sum of Squares |  |  |

**Câu hỏi: (CĐR: L2)**

1.

*(2đ)* Điền các thông tin còn thiếu vào các dấu (?) trong mô hình. Giải thích ý nghĩa của hệ số β1​ và hệ số β2​.

2.

*(1,5đ)* Viết mô hình hồi quy tổng thể, hàm hồi quy tổng thể, mô hình hồi quy mẫu và hàm hồi quy mẫu. Hệ số ước lượng được \(\hat {β_2}​, \hat {β_3}\)​ có phù hợp với lý thuyết kinh tế không?

3.

*(1,5đ)* Hãy cho biết khi chi phí marketing tăng 30 triệu và giá bán ra của sản phẩm không đổi thì doanh thu thay đổi trong khoảng nào?

4.

*(1,5đ)* Tính TSS,ESS,RSS,SD(Y). Giải thích ý nghĩa của hệ số R2.

5.

*(1,5đ)* Kiểm định sự phù hợp của hàm hồi quy bằng kiểm định F.

6.

*(1đ)* Nếu xét yếu tố bối cảnh chung của thị trường bánh ảnh hưởng đến doanh thu bán ra với hai phạm trù: thị trường tăng trưởng và thị trường suy thoái. Viết hàm hồi quy tổng thể cho các trường hợp đang xét (có sự tương tác giữa các biến giả và biến chất).

7.

*(1đ)* Kết quả hồi quy sau đây dùng để làm gì và kết luận của bạn như thế nào về vấn đề này? \(X_{3i} = \alpha_1 + \alpha_2 X_{2i} + U_i\)​ thu được \(R_p^2​=0.300.\)

**Cho biết:**

\(t_{0.025}^{12} = 2.179; F_{0.05}^{(2,12)} = 3.885, F_{0.05}^{(1,12)} = 4.747, F_{0.05}^{(1,13)} = 4.667, t_{0.025}^{10} = 2.228, t_{0.05}^{12} = 1.812, \chi_{0.025}^2 = 20.4832, \chi_{0.975}^2 = 3.247\)

**Lời giải**

**1.**

\(\hat{\beta}_j = t_j \cdot se(\hat{\beta}_j) \)

\(\hat{\beta}_1 = 1,345 \times 29,833 = 40,125\)

\(\hat{\beta}_2 = 0,189 \times (-3,693) = -0,698\)
 \(\hat{\beta}_3 = 0,276 \times 5,478 = 1,512\)

**Giải thích:**

-

\(\hat\beta_1 = 40,125\) cho biết khi giá bán sản phẩm (X2) và chi phí marketing (X3) đều = 0 thì doanh thu bánh bán ra (Y) trung bình là 40,125 triệu.

-

\(\hat{\beta}_2 = -0,698\) cho biết trong điều kiện chi phí marketing không đổi, khi giá bán sản phẩm (X2) tăng thêm 1 triệu đồng thì doanh thu bánh bán ra (Y) trung bình sẽ giảm đi 0,698 triệu đồng.

**Câu 2:**

-

\(PRM: Y_i = β_1 + β_2 X_{2i} + β_3 X_{3i} + u_i\)

 \(PRF: E(Y / X_{2i}, X_{3i}) = β_1 + β_2 X_{2i} + β_3 X_{3i} \)

\(SRM: Y_i = 40,125 - 0,698 X_{2i} + 1,512 X_{3i} + e_i\)

\(\text{SRF: } \hat{Y}_i = \hat{\beta}_1 + \hat{\beta}_2 X_{2i} + \hat{\beta}_3 X_{3i}\)

 \(\Rightarrow \hat{Y}_i = 40,125 - 0,698 X_{2i} + 1,512 X_{3i} \)
- **Phù hợp lý thuyết kinh tế:**

  - \(\hat{\beta}_2 = -0,698 < 0\): Phù hợp do khi giá bán (\(X_2\)) tăng thì doanh thu giảm.
  - \(\hat{\beta}_3 = 1,512 > 0\): Phù hợp do khi chi phí marketing (\(X_3\)) tăng thì doanh thu tăng.

**Câu 3:**

Ta có khoảng đối xứng cho \(\beta_3\):

\(\hat{\beta}_3 - se(\hat{\beta}_3) \cdot t_{\frac{\alpha}{2}}^{n-k} \le \beta_3 \le \hat{\beta}_3 + se(\hat{\beta}_3) \cdot t_{\frac{\alpha}{2}}^{n-k}\)

\(\Rightarrow 1,512 - 0,276 \cdot 2,179 \le \beta_3 \le 1,512 + 0,276 \cdot 2,179\)

\(\Rightarrow 0,911 \le \beta_3 \le 2,113\)

Vậy khi chi phí marketing...

**Câu 4:**

\(RSS = (n - k) \cdot \hat{\sigma}^2 = (15 - 3) \times 1,748^2 = 36,666\)

\(TSS = \frac{RSS}{1 - R^2} = \frac{36,666}{1 - 0,970} \approx 1222,2\)

\(ESS = TSS - RSS = 1222,2 - 36,666 = 1185,534\)

\(SD(Y) = \sqrt{\frac{TSS}{n-1}} = \sqrt{\frac{1222,2}{14}} = 9,343\)

- Ý nghĩa \(R^2 = 0,970\): cho biết mô hình hồi quy giải thích được \(97\%\) sự biến động của doanh thu bán bánh ra (Y) thông qua biến động của giá bán và chi phí marketing.

**Câu 5:**

Xét bài toán kiểm định:\(\begin{cases} H_0: \beta_2 = \beta_3 = 0 \\ H_1: \beta_2^2 + \beta_3^2 > 0 \end{cases} \)Tiêu chuẩn kiểm định:

\(F = \frac{R^2}{1 - R^2} \cdot \frac{n - k}{k - 1} = \frac{0,970}{1 - 0,970} \cdot \frac{12}{2} = 194\)

Miền bác bỏ: \(W_\alpha = \left\{ F : F > F_\alpha(k - 1; n - k) \right\}\)

Ta có:\( F_\alpha(k - 1; n - k) = F_{0,05}(2, 12) = 3,885\)

\(\Rightarrow W_\alpha = \left\{ F : F > 3,885 \right\}\)

KL: \(Do \ F_{qs} = 194 > 3,885\), ta bác bỏ \(H_0.\) Vậy với mức ý nghĩa \(5\%\), hàm hồi quy phù hợp.

**Câu 6:**

\(D = \begin{cases} 0 \text{ nếu thị trường suy thoái} \\ 1 \text{ nếu thị trường tăng trưởng} \end{cases}\)

\(\Rightarrow E(Y / X_{2i}, X_{3i}, D) = \beta_1 + \beta_2 X_2 + \beta_3 X_3 + \beta_4 D + \beta_5 (DX_2) + \beta_6 (DX_3)\)

**Câu 7:**

Ta có MH ban đầu: \(Y_i = \beta_1 + \beta_2 X_{2i} + \beta_3 X_{3i} + u_i \quad (1)\)

Xét mô hình: \(X_{3i} = \alpha_1 + \alpha_2 X_{2i} + u_i^{(2)} \quad (2) \ thu \ được \ R_p^2 = 0,300\)

Xét bài toán kiểm định:\(\begin{cases} H_0: \text{Trong (1) không có ĐC T} \\ H_1: \text{Trong (1) có ĐC T} \end{cases} \)

\(F = \frac{R_p^2}{1 - R_p^2} \cdot \frac{n - k+ 1}{k - 2} = \frac{0,300}{1 - 0,300} \cdot \frac{15 - 3 + 1}{3 - 2} = \frac{0,300}{1 - 0,300} \cdot \frac{13}{1} = 5,571\)

Miền bác bỏ: \(K > F_\alpha(k - 2; n - k + 1)\)

\(\Rightarrow K > F_{0,05} (1; 13) = 4,667 \rightarrow \text{Bác bỏ } H_0, \text{ chấp nhận } H_1.\)

Vậy...

---

**ĐỀ SỐ 2**

Khảo sát sự liên hệ giữa doanh thu của một mặt hàng xuất khẩu của một phân xưởng \(Y\) (đơn vị: triệu) với số tiền lương chi trả cho công nhân \(X_2\) (đơn vị: triệu đồng) và số lượng công nhân \(X_3\) (đơn vị: người) với *α=5%* thu được kết quả hồi quy bội như sau. *(Các kết quả lấy 3 chữ số thập phân).*

                                                                | **Dependent Variable: Y** | **Method: Least Squares** |  |  |  |
| --- | --- | --- | --- | --- |
| **Sample** | 1 - 22 |  |  |  |
| **Included Observations** | 22 |  |  |  |
| **Regressor** | **Coefficient** | **Std. Error** | **t-Statistic** | **Prob.** |
| C ![image](../../../assets/339/1788581465-image-20260905111104-7_d07224bc.png) ![image](../../../assets/339/1788581480-image-20260905111120-8_0944825e.png) | ? 1.850 ? | 1.900 ? 0.320 | 31.789 4.111 7.500 | 0.000 |
| 0.000 |  |  |  |  |
| 0.000 |  |  |  |  |
| R-squared | 0.940 | Mean Dependent Var | 90.000 |  |
| R Bar-squared | ? | Residual Sum of Squares |  |  |
| S.D. Dependent Var |  | Total Sum of Squares | 6069.000 |  |
| S.E. of Regression |  | Explained Sum of Squares |  |  |

**Câu hỏi: (CĐR: L2)**

1. *(2đ)* Điền các thông tin còn thiếu vào các dấu (?) trong mô hình. Giải thích ý nghĩa của hệ số \(\hat{\beta}_2\) và hệ số\( \hat{\beta}_3\).
2. *(1.5đ)* Viết mô hình hồi quy tổng thể, hàm hồi quy tổng thể, mô hình hồi quy mẫu và hàm hồi quy mẫu. Hệ số ước lượng được \(\hat{\beta}_1, \hat{\beta}_3\) có phù hợp với lý thuyết kinh tế không?
3. *(1.5đ)* Hãy cho biết khi số công nhân giảm 10 người và tiền lương không đổi thì doanh thu tăng 10 triệu được không?
4. *(1.5đ)* Tính ESS, RSS, SDY(Y), \(\hat{\sigma}^2\). Giải thích ý nghĩa của hệ số \(R^2\).
5. *(1.5đ)* Có ý kiến cho rằng hệ số \(\beta_3\) không tác động đến biến phụ thuộc. Hãy đưa ra kết luận về ý kiến đó.
6. *(1đ)* Nếu xét thêm yếu tố nhu cầu của thị trường Trung Quốc tăng cao vào quý 4 trong năm và thấp hơn vào các quý còn lại tác động lên doanh thu. Viết hàm hồi quy tổng thể cho các trường hợp đang xét (có sự tương tác giữa các biến giả và biến chất).
7. *(1đ)* Kết quả hồi quy sau đây dùng để làm gì và kết luận của bạn như thế nào về vấn đề này?

\(X_{2i} = \alpha_1 + \alpha_2 X_{3i} + U_i, \text{ thu được } R_p^2 = 0.600\)

**Cho biết:**

\(t_{0.025}^{19} = 2.093\)

\(F_{0.05}^{(2;19)} = 3.522\)

\(F_{0.05}^{(1;19)} = 4.381\)

\(F_{0.05}^{(1;20)} = 4.351\)

\(t_{0.025}^{10} = 4.351\)

\(t_{0.05}^{19} = 1.812\)

\(\chi_{0.025}^2 = 20.4832\)

\(\chi_{0.975}^2 = 3.247\)

**Lời giải**

**1.**

\(\widehat{\beta}_1 = 1,900 \times 31,789 = 60,399 \quad \left(<\widehat{\beta}_1 = t_1 \times se(\widehat{\beta}_1)>\right)\)

\(se(\widehat{\beta}_2) = \frac{1,850}{4,111} = 0,450\)

\(\widehat{\beta}_3 = 0,320 \times 7,500 = 2,400\)

- \(\widehat{\beta}_2 = 1,850\) cho biết trong điều kiện số công nhân (\(X_3\)) không đổi, khi tiền lương chi trả cho công nhân (\(X_2\)) tăng 1 triệu đồng thì doanh thu (Y) trung bình tăng thêm 1,850 triệu đồng.
- \(\widehat{\beta}_3 = 2,400\) cho biết trong điều kiện tiền lương không đổi, khi số lượng công nhân (\(X_3\)) tăng 1 người thì doanh thu (Y) trung bình sẽ tăng thêm 2,400 triệu đồng.

**2.**

- PRM: \(Y_i = \beta_1 + \beta_2 X_{2i} + \beta_3 X_{3i} + u_i\)
- PRF: \(E(Y \vert{} X_{2i}, X_{3i}) = \beta_1 + \beta_2 X_{2i} + \beta_3 X_{3i}\)
- SRM:

\(Y_i = \widehat{\beta}_1 + \widehat{\beta}_2 X_{2i} + \widehat{\beta}_3 X_{3i} + e_i\) \(= 60,399 + 1,850 X_{2i} + 2,400 X_{3i} + e_i\)

- SRF: \(\widehat{Y}_i = 60,399 + 1,850 X_{2i} + 2,400 X_{3i}\)

\(ESS = TSS \times R^2 = 6069 \times 0,940 = 5704,860\)

\(RSS = TSS - ESS = 6069 - 5704,860 = 364,140\)

\(SD(Y) = \sqrt{\frac{TSS}{n-1}} = \sqrt{\frac{6069}{21}} = 17,000\)

\(\widehat{\sigma}^2 = \frac{RSS}{n-k} = \frac{364,14}{22-3} \approx 19,165\)

- \(R^2 = 0,940 \)cho biết mô hình hồi quy giải thích được \(94\%\) sự biến động của doanh thu Y tháng qua sự biến động của tiền lương (\(X_2\)) và số lượng công nhân (\(X_3\)).

**5.**

\(\begin{cases} H_0: \beta_3 = 0 \\ H_1: \beta_3 \neq 0 \end{cases}\)

\(t_{qs}(\widehat{\beta}_3) = 7,500\)

\(\text{Prob} = 0,000\)

Do \(\text{P-value} = 0,000 < \alpha = 0,05 \rightarrow Bác \ bỏ \ H_0.\)

**Kết luận:** Ý kiến trên sai, số lượng công nhân có tác động đến doanh thu.

**6.**

\(Đặt \ D = \begin{cases} 1 & \text{cho quý IV} \\ 0 & \text{cho các quý còn lại} \end{cases}\)

Hàm hồi quy tổng thể có sự tương tác là:

\(E(Y \vert{} X_2, X_3, D) = \beta_1 + \beta_2 X_2 + \beta_3 X_3 + \beta_4 D + \beta_5 (D \cdot X_2) + \beta_6 (D \cdot X_3)\)

**Nhận xét:** Sự tương tác làm thay đổi cả hệ số chặn và hệ số góc mô hình. Các hệ số \(\beta_5, \beta_6\) cho biết sự khác biệt về mức tác động biên của tiền lương và số công nhân lên doanh thu giữa quý IV so với các quý khác.

**7.**

Ta có mô hình ban đầu: \(Y_i = \beta_1 + \beta_2 X_{2i} + \beta_3 X_{3i} + u_i \quad (1)\)

Xét mô hình:

\(X_{2i} = \alpha_1 + \alpha_2 X_{3i} + u_i \quad (2) \quad \text{với } R_p^2 = 0,600\)

Xét bài toán kiểm định:

\(\begin{cases} H_0: \text{Mô hình (1) có ĐCT} \\ H_1: \text{Mô hình (1) không có ĐCT} \end{cases}\)

\(K = \frac{R_p^2}{1 - R_p^2} \cdot \frac{n - k + 1}{k - 2} = \frac{0,6}{1 - 0,6} \cdot \frac{22 - 3 + 1}{3 - 2} = 30\)

Miền bác bỏ:

\(K > F_\alpha (k - 2; n - k + 1)\)

\(\Rightarrow K > F_{0,05}(1; 20)\)

\(\Rightarrow K > 4,35 \rightarrow \text{Bác bỏ } H_0 \text{, chấp nhận } H_1\)

Vậy mô hình (1) có hiện tượng đa cộng tuyến (ĐCT).

---

**ĐỀ SỐ 3**

Khảo sát sự liên hệ giữa sản lượng sản xuất một loại hàng hoá Y (đơn vị: 1 sản phẩm) theo giá bán ra của sản phẩm \(X_2\) (đơn vị: trăm nghìn) và nhu cầu tiêu thụ sản phẩm \(X_3\) (đơn vị: 1 sản phẩm) với \(\alpha = 5\%\) thu được kết quả của mô hình hồi quy bội được cho trong bảng sau. *(Các kết quả lấy 3 chữ số thập phân)*

                                                                  | Dependent Variable: Y |  |  |  |  |
| --- | --- | --- | --- | --- |
| Method: Least Squares |  |  |  |  |
| Sample: 1 10 |  |  |  |  |
| Included observations: 10 |  |  |  |  |
| Regressor | Coefficient | Std. Error | t-Statistic | Prob |
| C | ? | 1.44452 | 22.3607 | 0.0000 |
| \(X_2\) | 0.575788 | ? | 2.60005 | 0.0000 |
| \(X_3\) | 1.202950 | 0.236743 | ? | 0.0000 |
| R-squared | ? | Mean dependent var | 57.1000 | 57.1000 |
| R Bar-squared | 0.991687 | S.D. dependent var |  |  |
| Residual Sum of Square | 10.713 |  |  |  |

Câu hỏi:

1. (2đ) Điền các thông tin còn thiếu vào các dấu (?) trong mô hình. Giải thích ý nghĩa của hệ số chặn \(\widehat{\beta}_1, hệ \ số \ góc \ \widehat{\beta}_2.\)

2. (1,5đ) Viết mô hình hồi quy tổng thể, hàm hồi quy tổng thể, mô hình hồi quy mẫu, hàm hồi quy mẫu? Hệ số chặn, hệ số góc ước lượng được \(\widehat{\beta}_2\) có phù hợp với lý thuyết kinh tế không?

3. (1,5đ) Hãy cho biết khi giá bán tăng 50 nghìn và nhu cầu sản phẩm không đổi thì sản lượng thay đổi trong khoảng nào.

4. (1,5đ) Tính TSS, SD(Y), ESS, \(\widehat{\sigma}^2\). Giải thích ý nghĩa của hệ số \(R^2\).

5. (1,5đ) Có ý kiến cho rằng hàm hồi quy không phù hợp, sử dụng kiểm định F hãy đưa ra kết luận.

6. (1đ) Nếu xét yếu tố bối cảnh chung của nền kinh tế cũng ảnh hưởng đến sản lượng với hai phạm trù nền kinh tế chung thuận lợi và nền kinh tế chung không thuận lợi. Viết hàm hồi quy tổng thể cho các trường hợp đang xét (có sự tương tác giữa các biến giá và biến chất).

7. (1đ) Kết quả hồi quy sau đây dùng để làm gì và kết luận của bạn như thế nào về vấn đề này?

\(X_{2i} = \alpha_1 + \alpha_2 X_{3i} + U_i \quad \text{thu được } R_p^2 = 0.300\)

Cho biết:

- \(t_{0.025}^{10} = 2.228; t_{0.05}^{10} = 1.812; F_{0.05}^{(2; 10)} = 4.1; \ F_{0.05}^{(2; 11)} = 4.84; \ \chi_{0.025}^2 = 20.4832; \ \chi_{0.975}^2 = 3.247; \ t_{0.025}^7 = 2.365; \ F_{0.05}^{(2; 7)} = 4.35; \ F_{0.05}^{(1; 7)} = 5.32\)

**Lời giải **

\(\Rightarrow \widehat{\beta}_1 = 1,44452 \times 22,3607 = 32,300\)

\(se(\widehat{\beta}_2) = \frac{\widehat{\beta}_2}{t_2} = \frac{0,575788}{2,60005} = 0,221\)

\(t(\widehat{\beta}_3) = \frac{\widehat{\beta}_3}{se(\widehat{\beta}_3)} = \frac{1,202950}{0,236743} = 5,081\)

\(\bar{R}^2 = 1 - (1 - R^2) \cdot \frac{n - 1}{n - k}\)

\(\Rightarrow 0,991687 = 1 - (1 - R^2) \cdot \frac{10 - 1}{10 - 3}\)

\(\Rightarrow 1 - R^2 = 0,006466\)

\(\Rightarrow R^2 = 0,994\)

\(\widehat{\beta}_1 = 32,300\) cho biết khi giá bán \(X_2\) và nhu cầu \(X_3\) đều \(= 0\) thì sản lượng (\(Y\)) trung bình là \(32,300\) đơn vị.

\(\widehat{\beta}_2 = 0,576\) cho biết trong điều kiện nhu cầu không đổi, khi giá bán \(X_2\) tăng thêm 1 đơn vị thì sản lượng (\(Y\)) trung bình sẽ tăng thêm \(0,576\) đơn vị.

**PRM: \(Y_i = \beta_1 + \beta_2 X_{2i} + \beta_3 X_{3i} + u_i\)**

**PRF: \(E(Y \vert{} X_{2i}, X_{3i}) = \beta_1 + \beta_2 X_{2i} + \beta_3 X_{3i}\)**

**SRM: \(Y_i = 32,300 + 0,576 X_{2i} + 1,203 X_{3i} + e_i\)**

**SRF: \(\widehat{Y}_i = 32,300 + 0,576 X_{2i} + 1,203 X_{3i}\)**

Xét tính phù hợp với lý thuyết kinh tế:

\(\widehat{\beta}_2 = 0,576 > 0 \rightarrow\) Phù hợp (hoặc không phù hợp tùy theo góc nhìn luật cầu: theo luật cầu, khi giá tăng thì sản lượng/lượng cầu thường giảm).

\(\widehat{\beta}_1 = 32,300 > 0 \rightarrow\) Phù hợp, đại diện cho mức sản lượng cơ sở.

Ta có khoảng đối xứng của \(\beta_2\): \(\widehat{\beta}_2 - se(\widehat{\beta}_2) \cdot t_{\alpha/2}^{(n-k)} \le \beta_2 \le \widehat{\beta}_2 + se(\widehat{\beta}_2) \cdot t_{\alpha/2}^{(n-k)}\)

\(\Rightarrow 0,575788 - 0,221 \cdot t_{0,025}^{(7)} \le \beta_2 \le 0,575788 + 0,221 \cdot t_{0,025}^{(7)}\)

\(\Rightarrow 0,0896 \le \beta_2 \le 1,0620\)

\(TSS = \frac{RSS}{1 - R^2} = \frac{10,713}{0,006466} = 1656,906\)

\(SD(Y) = \sqrt{\frac{TSS}{n - 1}} = \sqrt{\frac{1656,906}{9}} = 13,568\)

\(ESS = TSS - RSS = 1656,906 - 10,713 = 1646,193\)

\(\widehat{\sigma}^2 = \frac{RSS}{n - k} = \frac{10,713}{7} = 1,530\)

Ý nghĩa \(R^2\): \(R^2 = 0,9935\) cho ta biết mô hình giải thích được \(99,35\%\) sự biến động của sản lượng thông qua sự biến động của giá bán và nhu cầu.

\(\begin{cases} H_0: \beta_2 = \beta_3 = 0 \\ H_1: \widehat{\beta}_2 + \widehat{\beta}_3 > 0 \end{cases}\)

Tiêu chuẩn kiểm định: \(F = \frac{R^2}{1 - R^2} \cdot \frac{n - k}{k - 1} = \frac{0,9935}{0,0065} \cdot \frac{7}{2} = 537,85\)

Miền bác bỏ: \(W_\alpha = \{F : F > F_\alpha(k - 1; n - k)\}\) \(\Rightarrow W_\alpha = \{F : F > F_{0,05}(2; 7)\} = \{F : F > 4,1\}\)

Kết luận: Do \(F_{qs} = 537,85 > 4,1 \rightarrow\) Bác bỏ \(H_0\), chấp nhận \(H_1\).

Vậy với \(\alpha = 0,05\), hàm hồi quy phù hợp.

Đặt \(D = \begin{cases} 0 & \text{cho nền kinh tế không thuận lợi} \\ 1 & \text{cho nền kinh tế thuận lợi} \end{cases}\)

Hàm hồi quy tổng thể: \(E(Y \vert{} X_2, X_3, D) = \beta_1 + \beta_2 X_{2i} + \beta_3 X_{3i} + \beta_4 D + \beta_5 (D \cdot X_2) + \beta_6 (D \cdot X_3)\)

Ta có mô hình đầu: \(Y_i = \beta_1 + \beta_2 X_{2i} + \beta_3 X_{3i} + u_i \quad (1)\)

Xét mô hình phụ: \(X_{3i} = \alpha_1 + \alpha_2 X_{2i} + u_i^* \quad (2)\) với \(R_p^2 = 0,300\)

Mô hình (2) dùng để kiểm tra xem mô hình (1) có hiện tượng đa cộng tuyến (ĐCT) hay không.

---

**ĐỀ SỐ 4**

Khảo sát sự liên hệ một cửa hàng bán bánh cho thấy mối liên hệ giữa doanh thu bánh bán ra \(Y\) (đơn vị: triệu đồng) theo giá bán ra của sản phẩm \(X_2\) (đơn vị: triệu đồng) và chi phí marketing \(X_3\) (đơn vị: triệu đồng) với \(\alpha = 5\%\) thu được kết quả của mô hình hồi quy bội được cho trong bảng sau. *(Các kết quả lấy 3 chữ số thập phân)*.

                                                     | **Dependent Variable: Y** | **Method: Least Squares** |  |  |  |
| --- | --- | --- | --- | --- |
| **Sample** | 1 - 15 |  |  |  |
| **Included Observations** | 15 |  |  |  |
| **Regressor** | **Coefficient** | **Std. Error** | **t-Statistic** | **Prob.** |
| \(C\) \(X_2\) \(X_3\) | ? ? ? | 1.345 0.189 0.276 | 29.833 -3.693 5.478 | 0.000 0.003 0.000 |
| R-squared | 0.970 | Mean Dependent Var | 60.200 |  |
| R Bar-squared | ? | Residual Sum of Squares |  |  |
| S.D. Dependent Var |  | Total Sum of Squares |  |  |
| S.E. of Regression | 1.748 | Explained Sum of Squares |  |  |

**Câu hỏi: (CĐR: L2)**

*1. (2đ)* Điền các thông tin còn thiếu vào các dấu (?) trong mô hình. Giải thích ý nghĩa của hệ số \(\beta_1\) và hệ số \(\beta_2\).

*2. (1.5đ)* Viết mô hình hồi quy tổng thể, hàm hồi quy tổng thể, mô hình hồi quy mẫu và hàm hồi quy mẫu. Hệ số ước lượng được \(\widehat{\beta}_2, \widehat{\beta}_3\) có phù hợp với lý thuyết kinh tế không?

*3. (1.5đ)* Hãy cho biết khi chi phí marketing tăng 30 triệu và giá bán ra của sản phẩm không đổi thì doanh thu thay đổi trong khoảng nào?

*4. (1.5đ)* Tính \(TSS, ESS, RSS, SD(Y)\). Giải thích ý nghĩa của hệ \(R^2\).

*5. (1.5đ)* Kiểm định sự phù hợp của hàm hồi quy bằng kiểm định F.

*6. (1đ)* Nếu xét yếu tố bối cảnh chung của thị trường bánh ảnh hưởng đến doanh thu bán ra với hai phạm trù: thị trường tăng trưởng và thị trường suy thoái. Viết hàm hồi quy tổng thể cho các trường hợp đang xét (có sự tương tác giữa các biến giả và biến chất).

*7. (1đ)* Kết quả hồi quy sau đây dùng để làm gì và kết luận của bạn như thế nào về vấn đề này?

\(X_{3i} = \alpha_1 + \alpha_2 X_{2i} + U_i\) thu được \(R_p^2 = 0.300\).

*Cho biết:*

\(t_{0.025}^{12} = 2.179, \quad F_{0.05}^{(2; 12)} = 3.885, \quad F_{0.05}^{(1; 12)} = 4.747, \quad F_{0.05}^{(1; 13)} = 4.667,\)

\(t_{0.025}^{10} = 2.228, \quad t_{0.05}^{10} = 1.812, \quad \chi_{0.025}^2 = 20.4832, \quad \chi_{0.975}^2 = 3.247.\)

**Giải **

**1.** \(\widehat{\beta}_j = t_j \cdot se(\widehat{\beta}_j)\)

\(\widehat{\beta}_1 = 1,345 \times 29,833 = 40,125\)

\(\widehat{\beta}_2 = 0,189 \times (-3,693) = -0,698\)

\(\widehat{\beta}_3 = 0,276 \times 5,478 = 1,512\)

**Giải thích:**

\(\widehat{\beta}_1 = 40,125\) cho biết khi giá bán sản phẩm (\(X_2\)) và chi phí marketing (\(X_3\)) đều \(= 0\) thì doanh thu bánh bán ra (\(Y\)) trung bình là \(40,125\) triệu đồng.

\(\widehat{\beta}_2 = -0,698\) cho biết trong điều kiện chi phí marketing không đổi, khi giá bán sản phẩm (\(X_2\)) tăng thêm 1 triệu đồng thì doanh thu bánh bán ra (\(Y\)) trung bình sẽ giảm đi \(0,698\) triệu đồng.

**2. **

PRM: \(Y_i = \beta_1 + \beta_2 X_{2i} + \beta_3 X_{3i} + u_i\)

PRF: \(E(Y / X_{2i}, X_{3i}) = \beta_1 + \beta_2 X_{2i} + \beta_3 X_{3i}\)

SRM: \(Y_i = 40,125 - 0,698 X_{2i} + 1,512 X_{3i} + e_i \Leftarrow \widehat{\beta}_1 + \widehat{\beta}_2 X_{2i} + \widehat{\beta}_3 X_{3i} + e_i\)

SRF: \(\widehat{Y}_i = \widehat{\beta}_1 + \widehat{\beta}_2 X_{2i} + \widehat{\beta}_3 X_{3i}\)\(= 40,125 - 0,698 X_{2i} + 1,512 X_{3i}\)

**- Phù hợp lý thuyết kinh tế: **

\(\, \widehat{\beta}_2 = -0,698 < 0\) phù hợp do khi giá bán (\(X_2\)) tăng thì doanh thu giảm.

\(\, \widehat{\beta}_3 = 1,512 > 0\) phù hợp do khi chi phí mar (\(X_3\)) tăng thì doanh thu tăng.

**3. **Ta có khoảng đối xứng cho \(\beta_3\): \(\widehat{\beta}_3 - se(\widehat{\beta}_3) \cdot t_{\frac{\alpha}{2}}^{n-k} \le \beta_3 \le \widehat{\beta}_3 + se(\widehat{\beta}_3) \cdot t_{\frac{\alpha}{2}}^{n-k}\)

\(\Rightarrow 1,512 - 0,276 \cdot 2,179 \le \beta_3 \le 1,512 + 0,276 \cdot 2,179\)

\(\Rightarrow 0,911 \le \beta_3 \le 2,113\)

**4. **

\(RSS = (n - k) \cdot \hat{\sigma}^2 = (15 - 3) \times 1,748^2 = 36,666\)

\(TSS = \frac{RSS}{1 - R^2} = \frac{36,666}{1 - 0,970} \approx 1222,2\)

\(ESS = TSS - RSS = 1222,2 - 36,666 = 1185,534\)

\(SD(Y) = \sqrt{\frac{TSS}{n - 1}} = \sqrt{\frac{1222,2}{14}} = 9,343\)

### **Ý nghĩa \(R^2 = 0,970\):** Cho biết mô hình hồi quy giải thích được \(97\%\) sự biến động của doanh thu bán bánh ra (\(Y\)) thông qua biến động của giá bán và chi phí marketing.

**5. **Ta có bài toán kiểm định: \(\begin{cases} H_0: \beta_2 = \beta_3 = 0 \\ H_1: \beta_2^2 + \beta_3^2 > 0 \end{cases}\)

Tiêu chuẩn kiểm định \(F = \frac{R^2}{1 - R^2} \cdot \frac{n - k}{k - 1} = \frac{0,970}{1 - 0,970} \cdot \frac{12}{2} = 194\)

Miền bác bỏ: \(W_\alpha = \{F : F > F_\alpha(k - 1 \,;\; n - k)\}\)

Ta có: \(F_\alpha(k - 1 \,;\; n - k) = F_{0,05}(2 \,;\; 12) = 3,885\)

\(\Rightarrow W_\alpha = \{F : F > 3,885\}\)

 Do \(F_{qs} = 194 > 3,885\), ta bác bỏ \(H_0\). Vậy với mức ý nghĩa \(5\%\), hàm hồi quy phù hợp.

**6. **Đặt \(D = \begin{cases} 0 & \text{nếu thị trường suy thoái} \\ 1 & \text{nếu thị trường tăng trưởng} \end{cases}\)

\(\Rightarrow E(Y / X_2, X_3, D) = \beta_1 + \beta_2 X_2 + \beta_3 X_3 + \beta_4 D + \beta_5 (D \cdot X_2) + \beta_6 (D \cdot X_3)\)

**7. **Ta có mô hình: \(Y_i = \beta_1 + \beta_2 X_{2i} + \beta_3 X_{3i} + u_i \quad (1)\)

Xét mô hình: \(X_{3i} = \alpha_1 + \alpha_2 X_{2i} + u_i^* \quad (2)\) thu được \(R_p^2 = 0,300\)

Xét bài toán kiểm định: \(\begin{cases} H_0: \text{Trong (1) không có ĐCT} \\ H_1: \text{Trong (1) có ĐCT} \end{cases}\)

\(F = \frac{R_p^2}{1 - R_p^2} \cdot \frac{n - k + 1}{k - 2} = \frac{0,300}{1 - 0,300} \cdot \frac{15 - 3 + 1}{3 - 2} = \frac{0,300}{1 - 0,300} \cdot \frac{13}{1} = 5,571\)

Miền bác bỏ: \(K > F_\alpha(k - 2 \,;\; n - k + 1)\)

\(\Rightarrow F > F_{0,05}(1 \,;\; 13) = 4,667 \rightarrow \text{Bác bỏ } H_0 \text{, chấp nhận } H_1\)
