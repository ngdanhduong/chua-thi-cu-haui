---
course_id: 339
course_title: "HaUI - Kinh tế lượng"
section_id: 10746
section_title: "Tổng hợp các dạng bài tập"
lesson_id: 11161
title: "Hiện tượng khuyết tật Phương sai thay đổi"
source_url: "https://www.onthiez.com/bai-tap/hoc-ly-thuyet.11161"
---
**1. Định nghĩa.**

Xét mô hình hồi quy tổng thể sau: \(? = \beta_1 + \beta_2?_2 + \beta_3?_3 + ?_i\) (1)

Trong đó ?2; ?3 là các biến độc lập trong mô hình hồi quy(tức chúng không có mối quan hệ gì với nhau, độc lập với nhau). Tuy nhiên trong thực tế các biến độc lập này là những đại lượng kinh tế, thường chúng sẽ có mối quan hệ chặt chẽ với nhau.

#### Định Nghĩa: Trong mô hình hồi quy, hiện tượng Phương sai thay đổi là hiện tượng mà giá trị phương sai không bằng nhau: ?i2 ≠ ?j2.

#### Chú ý: nếu trong mô hình có hiện tượng đa cộng tuyến thì trong mô hình đó mọi bài toán ước lượng và bài toán kiểm định sẽ không chính xác (ta gọi hiện tượng đa cộng tuyến còn là khuyết tật đa cộng tuyến)

**2. Cách xác định hiện tượng Phương sai thay đổi**. sử dụng 3 kiểm định.

1. Phương pháp 1. Kiểm định Park

Hàm hồi quy phụ: ln(?2) = ?1 + ?2 ln(?j) + ?; ?j = ?2ℎ?ặ? ?j = ?3. (2)

1.
2. Phương pháp 2. Kiểm định White

Hàm hồi quy phụ: ?2 = ?1 + ?2?1 + ?3?2 + ?4(?1)2 + ?5(?2)2 + ?6?1?2 + ? (3)

Chú ý: Trong hàm hồi quy phụ của White có 6 biến (theo lý thuyết), tuy nhiên trong một số bài tập **người ta chỉ để mô hình phụ của White có 2 hoặc 3 … biến ví dụ: :**** **\(?^2 = \alpha_1 + \alpha_2(?_1)^2 + ?\) .

1.
2. Phương pháp 3. Kiểm định dựa trên biến phụ thuộc.

Hàm hồi quy phụ:

![image](../../../assets/339/1749109513-image_ddc27946.png)

Kết luận có hiện tượng phương sai thay đổi hay không ta kiểm định 1 trong 3 bài toán sau:

Kiểm định sự phù hợp của mô hình hồi quy phụ :

Giả thiết \(H_0: R^2=0\) (ℎà? ℎồ? ??? ?ℎụ 2; 3; 4 ?? ?ℎù ℎợ? → ℎà? (1) ?? ?ó ?ℎươ?? ??? ?ℎ?? đổ?)

Đối thiết \(?_1∶ ?^2 > 0\) (ℎà? ℎồ? ??? ?ℎụ 2; 3; 4 ?ó ?ℎù ℎợ? → ℎà? (1) ?ó ?ℎươ?? ??? ?ℎ?? đổi

![image](../../../assets/339/1749109631-image_cf9df5de.png)

Trong đó ?2 - hệ số xác định của mô hình hồi quy phụ trên.

  Kiểm định sự phù hợp tương đương với kiểm định cho hệ số góc bằng 0 hay khác 0 của mô hình hồi quy phụ :

Giả thiết \(?_0∶ \alpha_3 = 0\) (→ hàm (1) không có PS thay đổi)

Đối thiết \(?_1∶ \alpha_3 ≠ 0\) (→ hàm (2) có PS thay đổi)

![image](../../../assets/339/1749109682-image_0e728dac.png)

#### Ngoài ra còn có thể kiểm định tương đương loại 3(mới) kiểm định theo chi bình phương.

Giả thiết ?0∶ → ℎà? (1)?? ?ó ?ℎươ?? ??? ?ℎ?? đổ?

Đối thiết ?1∶ → ℎà? (1) ?ó ?ℎươ?? ??? ?ℎ?? đổ?

?2 = ??2 ??ề? ?á? ?ỏ∶ ?qs2 > ?a (1).

Trong đó ?2- hệ số xác định của mô hình hồi quy phụ trên; ? (1) − ??? ?ả?? chi bình phương.

Chú ý: trong bảng kết quả MFIT3(bảng kết quả bằng tiếng anh ban đâu) cho them dòng: D:Heteroscedasticity*CHI-SQ(1)=7.8996*F(1;26)=10.2192-có nghĩa là

**Mục D này dùng để kiểm định hiện tượng phương sai thay đổi theo biến phụ thuộc (tự cho hàm phụ 4).**

![image](../../../assets/339/1749109789-image_7c50db58.png)

Ghy nhớ: Đề câu 7 có thể cho 1 mô hình hồi quy phụ nào đó, luôn nhớ có xuất hiện ?? − ?ố ?ư thì luôn dùng để kiểm định khuyết tật phương sai thay đổi. cần xem nó là mô hình 2;3 hoặc 4 và sử dụng 1 trong 3 cách kiểm định (phụ thuộc vào dữ liệu của đề và chỉ số tra bảng cho sẵn) tương đương để đưa ra kết luận.

**Các ví dụ:**

**Ví dụ 1: **Với Y là Tổng chi phí; X2 là Chi phí nhân công; X3 là Chi phí nguyên vật liệu D là biến giả. Cho a = 5%. (Đơn vị tính: triệu đồng)

*(Lấy 3 chữ số thập phân khi tính toán)*

Dependent variable is Y

21 observations used for estimation from 1 to 21

                           | Regressor | Coefficient | Standard Error | T-Ratio [Prob] |
| --- | --- | --- | --- |
| INPT | 1.841 | 1.68 | 1.096[.625] |
| X2 | 1.21 |  | 2.363[.000] |
| X3 | .797 |  | 2.908[.000] |

 R-Square .980

D: Heteroscedasticity* CHI-SQ (1) = 6.27 [.012] * F(1,19) = 8.23 [.010]

 **Câu 7: **Giả sử dùng kiểm định dựa trên biến phụ thuộc để phát hiện hiện tượng phương sai sai số thay đổi thì mô hình hồi quy phụ được viết như thế nào? Hãy tính hệ số xác định của mô hình đó và kiểm tra khuyết tật của mô hình ban đầu.

![image](../../../assets/339/1749109862-image_33acd3e2.png)

  Giải: Thống kê D này nhằm kiểm tra hiện tượng PSSS thay đổi dựa trên nghi ngờ có sự thay đổi theo biến phụ thuộc. Thống kê CHI-SQ (1) trong mục D của bảng được tính bởi công thức: c2 = nR 2 .

Trong đó: n là kích thước mẫu; R2 là hệ số xác định của mô hình: ei2 = a1 + a2 .Yˆ 2 + V

![image](../../../assets/339/1749109895-image_c2187dcd.png)

 **Ví dụ 2: **Câu 7: Giả sử dùng kiểm định dựa trên biến phụ thuộc để phát hiện hiện tượng phương sai sai số thay đổi, tính được R2 = 0,69 thì giá trị R2 đó thu được từ mô hình nào? Kiểm tra khuyết tật của mô hình.

![image](../../../assets/339/1749109947-image_be19fcca.png)

Tính được R2 = 0,69 thì giá trị R2 đó thu được từ mô hình ei2 = a1 + a2 .Yiˆ 2 + V

#### Kiểm định sự phù hợp của mô hình hồi quy phụ :

 Giả thiết ?0∶ ?2 = 0 (→ ℎà? ??? đầ? ?? ?ó ?ℎươ?? ??? ?ℎ?? đổ?)

 Đối thiết ?1∶ ?2 > 0 (ℎà? ??? đầ? ?ó ?ℎươ?? ??? ?ℎ?? đổ?)

![image](../../../assets/339/1749109998-image_19f4f774.png)

Vậy hàm ban đầu có khuyết tập phương sai thay đổi.

**Ví dụ 3: **Các biến số: Q: Sản lượng; K: Vốn; L: Lao động Cho a=5%. *(Lấy 3 chữ số thập phân khi tính toán)*

Dựa vào số liệu của 28 quan sát, người ta ước lượng được mô hình sau:

Qˆ = 4,874+ 0,621K + 0,882L

(Se) (0,227) (0,099) (0,141)

R2 = 0,817 TSS = 7,187

 Cho *F*(1,26) = 4.35; *n** *= 28;

Câu 7. Khi hồi quy bình phương phần dư phụ thuộc vào bình phương của Qˆ , ta thu được CHI-SQ(1)

= 7,99. Từ kết quả trên bạn thấy được điều gì?

 Giải:R2: hệ số xác định thu được khi hồi quy mô hình: *e*2 = a1 +a2 *Qi^2 *+ *vi *(2) ;

Giá trị này dùng để kiểm tra hiện tượng phương sai sai số thay đổi ở mô hình ban đầu, KĐ cặp giả thiết: H0: Phương sai sai số ko đổi(đồng đều)

H1: Phương sai sai số thay đổi

###

![image](../../../assets/339/1749110101-image_aafbfa15.png)

### MBB Wa = {*F *: *F *> *F *(1,26) = 4.35} chấp nhận H1.

**Ví dụ 4: ***Kí hiệu: *

S: Sản lượng(nghìnchiếc)

P: Giá sản phẩm (triệuđồng/chiếc)

TC: Chi phí nguyên vật liệu (triệu đồng)

Cho a =5%. *(Lấy 3 chữ số thập phân khi tính toán)*

Ordinary Least Squares Estimation

Dependent variable is S

                                 | 28 observations used for esti | mation from 1 to 28 |  |  |
| --- | --- | --- | --- |
| Regressor | Coefficient | Standard Error | T-Ratio [Prob] |
| INPT |  | 8.11 | .43 |
| P |  | 1.29 | 3.047 |
| TC | -0.499 |  | -4.305 |

R-Bar-Squared .538 S.D of Dependent Variable 20.89

Câu 7: Khi hồi quy ln(ei2 ) = a1 + a2 ln(Pi ) + vi ta thu được R2 = 0,541. Hãy cho biết mô hình dùng để

làm gì? Kết luận gì qua kết quả hồi quy đó?

*Cho biết:*

##

![image](../../../assets/339/1749110228-image_2a391d92.png)

Giải: Mô hình này dùng để kiểm tra cho mô hình ban đầu có hiện tượng phương sai thay đổi theo giả thuyết của Park.

 Giả thiết ?0∶ ?2 = 0 (→ ℎà? ??? đầ? ?? ?ó ?ℎươ?? ??? ?ℎ?? đổ?)

 Đối thiết ?1∶ ?2 > 0 (ℎà? ??? đầ? ?ó ?ℎươ?? ??? ?ℎ?? đổ?)

![image](../../../assets/339/1749110251-image_67b432f4.png)

Vậy hàm ban đầu có khuyết tập phương sai thay đổi.
