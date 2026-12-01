{
// Danh bạ theo trang "Khách sạn – Nhà nghỉ" của Cổng TTĐT tỉnh Vĩnh Long (vinhlong.gov.vn) + bổ sung từ các trang du lịch.
// Mỗi vùng: [tên xã/phường, mã vùng cũ, vĩ độ, kinh độ, [[tên, sao, điện thoại, địa chỉ], ...]]
const A=[
["Phường Long Châu","vl",10.253,105.972,[
["Khách sạn Sài Gòn Vĩnh Long",4,"0270 3879 988","Số 02 Trưng Nữ Vương"],["Khách sạn Cửu Long",3,"0270 3823 656","Số 2 đường Phan Bội Châu"],["Khách sạn Ngũ Long",2,"0270 3827 147","Số 34 Trưng Nữ Vương"],["Khách sạn Cửu Long A",2,"0270 3838 956","Số 01 đường 1 Tháng 5"],["Khách sạn Ngũ Long Hai",2,"0270 3862 345 · 0918 280 033","Số 36 Trưng Nữ Vương"],["Khách sạn Minh Khuê",2,"0270 3826 688","Số 38 Trưng Nữ Vương"],["Khách sạn Ngọc Hưng",2,"0270 3837 989","Số 62/9 Võ Văn Kiệt"],["Khách sạn Xuân Hương",2,"0270 3823 350","Số 245A Phạm Hùng"],["Khách sạn Phước Thành IV",2,"0270 3868 779","Số 16-20 Nguyễn Huệ"],["Khách sạn Ngôi Sao",1,"0270 3836 151","Số 81A Trưng Nữ Vương"],["Khách sạn Ngũ Long Tam",1,"0270 6266 668","Số 83 Trưng Nữ Vương"],["Khách sạn Phượng Hoàng",1,"0270 3822 156","Số 2R Hùng Vương"],["Khách sạn Phụng Hoàng",1,"0270 3825 185","Số 2H Hùng Vương"],["Khách sạn Lạc Long",1,"0270 3836 846","Số 2G Hùng Vương"],["Khách sạn Ngọc Trang",1,"0270 3832 581","Số 18 Hùng Vương"],["Khách sạn Hoa Ngọc",1,"0270 3837 838","Số 01/6 Hoàng Thái Hiếu"],["Khách sạn Ánh Hồng",1,"0270 3912 590","Số 01/2 Hoàng Thái Hiếu"],["Khách sạn Khánh Quỳnh",1,"0270 3837 116","Số 2A Hưng Đạo Vương"],["Khách sạn Vân Trang",1,"0270 3838 181 · 0901 211 090","Số 3C Hưng Đạo Vương"],["Khách sạn Tấn Hưng",1,"0270 3832 021","Số 5A Hưng Đạo Vương"],["Khách sạn Đông Quân",1,"0907 724 438","Số 07 Hưng Đạo Vương"],["Khách sạn Tín Khoa",1,"0270 3832 581","Số 18 Hùng Vương"],["Khách sạn Thiên Thanh",1,"0270 3822 099","Số 2G-2H Hùng Vương"],["Khách sạn Lộc Phúc",1,"0270 3822 546","Số 50 Nguyễn Thị Út, khóm Lê Văn Tám"],["Khách sạn Ngọc Trâm",1,"0270 3836 867","Số 64T-64U khóm 5"],["Khách sạn Tấn Sang",1,"0917 147 167","Số 2/15D Phạm Hùng"],["Khách sạn Phương Thảo",1,"0270 3822 848","Số 105 Nguyễn Huệ"],["Khách sạn Mekong Star",0,"0705 955 567","Hùng Vương, khu trung tâm"]]],
["Phường Phước Hậu","vl",10.24,105.978,[
["Khách sạn Kim Chi Hoàng Gia",3,"0388 799 049","Số 53F12-53F14 Phạm Thái Bường, khóm 1"],["Khách sạn Tài Nguyên",2,"0270 3827 235","Số 60/12 đường Mậu Thân"],["Khách sạn Ban Mê",1,"0270 3843 248","Số 73/16D Phó Cơ Điều"],["Khách sạn Phước Hưng",1,"0979 449 549 · 0917 477 708","Số 44/62B khóm 2"],["Khách sạn Ngọc Hưng (Phó Cơ Điều)",1,"0270 3837 989","Số 71/22 Phó Cơ Điều"],["Khách sạn Tân An Lộc",1,"0270 3852 699","Số 64/22 Phó Cơ Điều"],["Khách sạn Ba Đức",1,"0270 3828 555","Số 67/26B đường Phó Cơ Điều"],["Khách sạn Hoàng Khiêm",1,"0270 6250 169","Số 88/1 Phạm Thái Bường, khóm 1"],["Khách sạn Phú Gia",1,"0270 3886 768 · 0913 798 764","Số 55A17 Phạm Thái Bường"],["Khách sạn Thanh Nguyên",1,"0971 743 967","Số 68/1C Phạm Thái Bường"],["Khách sạn Ngọc Yến",1,"0270 3833 979 · 0919 503 019","Số A15 đường Trần Phú, khóm 6"],["Vin Hotel Vĩnh Long",0,"0270 3883 666","Khu Vincom, Phạm Thái Bường"],["Ruby Hotel Vĩnh Long",0,"0942 086 080","Số 255A Nguyễn Văn Thiệt"],["Paris Hôtel & Café",0,"0938 126 216","A1-2 Trần Phú"]]],
["Phường Tân Ngãi","vl",10.236,105.94,[
["Khách sạn Trường An",2,"0270 3815 241","Số 29 QL1A, Thuận An"],["Khách sạn Hoàng Hảo",2,"0270 3827 414","Số 234 ấp Tân Vĩnh Thuận"],["Khách sạn Hồng Phượng",1,"0270 3910 718","Số 286 Tân Vĩnh Thuận"],["Khách sạn Nguyễn Mai",1,"0270 3815 840","Số 217B quốc lộ 80, ấp Tân Thạnh"]]],
["Xã Long Hồ","vl",10.25,105.995,[
["Khách sạn Vinh Sang",1,"0270 3858 350","Ấp An Thuận (cù lao An Bình)"],["Khách sạn Nhật Phương",1,"0270 3963 290 · 0903 144 026","Số 197/15 ấp Long Thuận"],["Khách sạn Tân Xuân",1,"0270 3828 241","Số 25B ấp Hưng Quới"],["Khách sạn Thanh Xuân",1,"0270 3829 228","Số 140A ấp Thanh Hưng"],["Khách sạn Anh Đức",1,"0270 3811 664","Số 7/5 Tân Hạnh"],["Riverside Park Eco Resort",1,"0979 333 949 · 0979 801 962","Số 283, tổ 20, Bình Hòa II, Bình Hòa Phước"],["Năm Thành Homestay",1,"0270 3858 883","Số 172/9 ấp Bình Lương (cù lao An Bình)"],["Mekong Riverside Homestay",1,"0270 3858 694","Số 145A/11 ấp Bình Lương (cù lao An Bình)"],["Phương Thảo Homestay",1,"0908 195 350 · 0270 3950 999","Tổ 8, ấp An Thạnh (cù lao An Bình)"],["Út Thủy Homestay",1,"0913 711 657","Ấp An Thạnh (cù lao An Bình)"],["Lê Thị Thúy An Homestay",1,"0919 220 282 · 0909 210 177","Số 53/4 ấp Phú Mỹ 1"],["Coco Home",1,"0270 3505 356","Ấp Hòa Quí"],["Nhà nghỉ Du lịch sinh thái Hoàng Hảo",1,"0270 3899 699","Khu nhà ở Hoàng Hảo, Quốc lộ 57"],["Ngọc Sang Homestay",0,"0978 193 878","Số 95/8 Bình Lương (cù lao An Bình)"],["Vân Trang Garden Hotel II",0,"0707 664 664","27C/7 tổ 7, ấp Tân An, Tân Hạnh"],["Bình An Village",0,"","Long Hồ, ven sông Cổ Chiên"]]],
["Xã Cái Nhum","vl",10.18,106.08,[["Khách sạn Ánh Hồng (Cái Nhum)",1,"0270 3840 238 · 0978 382 922","Khóm 1"],["Khách sạn Nghĩa Hiệp",1,"0270 3719 777","Ấp Mỹ An, Bình Ninh"]]],
["Phường Bình Minh","vl",10.065,105.83,[["Khách sạn Khôi Hoa",2,"0916 244 442","Số 5115, tổ 9, ấp Đông Hậu"],["Khách sạn Đức Đào",1,"0703 741 646","Số 5938/1, khóm 4"],["Khách sạn Tân Thành 2",1,"0983 170 690","Số 5319, tổ 1, khóm 5"]]],
["Xã Trà Ôn","vl",9.965,105.92,[["Khách sạn Chiêu Hùng",1,"0703 770 246","Số 20A Gia Long, Khu I"],["Khách sạn Trung Tính",1,"0703 770 566","Số 100A1 Thống Chế Điều Bát, khu 3"]]],
["Xã Trung Thành","vl",10.09,106.18,[["Khách sạn Tân Thành 6",1,"0703 979 888","Số 162 Nam Kỳ Khởi Nghĩa"]]],
["Xã Trung Ngãi","vl",10.13,106.12,[["Coco Riverside Lodge",1,"0943 113 443 · 0913 931 193","Ấp Phú Ân"]]],
["Xã Trà Côn","vl",9.99,105.99,[["Nông trại du lịch – Sân chim Vàm Hồ",0,"0903 759 744","Ấp Tân Quý"]]],
["Phường Trà Vinh","tv",9.935,106.345,[["Khách sạn Bích Ngoan",0,"0359 275 252","Số 17/22 đường 19 tháng 5"],["Nhà khách Vĩnh Trà",0,"02943 8680888","Số 4A Nguyễn Thị Minh Khai, khóm 2"],["Khách sạn Sanh Phúc",0,"0294 3737 999","Số 419 Đồng Khởi"],["Khách sạn Gia Hòa II",0,"0294 3858 008","50 Lê Lợi"],["Khách sạn Thanh Trà",0,"","Số 01 Phạm Thái Bường"]]],
["Phường Nguyệt Hóa","tv",9.918,106.322,[["Nhà khách tỉnh (Nhà hàng Cửu Long)",0,"0294 2460 001","Số 25 Võ Nguyên Giáp"],["Khách sạn Cửu Long Trà Vinh",3,"0294 3862 615","Số 999 Nguyễn Thị Minh Khai"],["Khách sạn Hoàn Mỹ 2",0,"0294 3863 399","132B Nguyễn Đáng"],["Khách sạn An Khang",0,"097 2676 499","Số 69 Võ Văn Kiệt"],["Khách sạn Ngọc Quý",0,"0294 3848 181","105 Võ Nguyên Giáp, khóm 6"],["Khách sạn Thanh Bình I",0,"0294 6266 789","Số 109 Võ Nguyên Giáp"],["Khách sạn Thanh Bình II",0,"0294 6260 999","Số 199 Võ Nguyên Giáp"]]],
["Phường Long Đức","tv",9.968,106.33,[["Hoàn Mỹ Homestay",0,"0377 118 839","Ấp Phú Hòa"],["Khách sạn Mỹ Cảng",0,"0294 628 3283","251 đường 30/4, ấp Sa Bình"]]],
["Phường Duyên Hải","tv",9.635,106.49,[["Khách sạn Hải Dương I",0,"0972 320 378","Số 14 đường 2/9, khóm 2"],["Khách sạn Hải Dương 2",0,"0916 093 059","Số 140A QL53, Phước Trị"],["Khách sạn Tường Vy",0,"0294 3590 999","Số 135 đường 3/2, khóm 1"]]],
["Phường Trường Long Hòa","tv",9.6,106.56,[["Farmstay Đất Cù Lao",0,"0932 991 979","Cảng cá Láng Chim"]]],
["Xã Tập Ngãi","tv",9.82,106.19,[["Lê Ngân Homestay",0,"09111 177 761","Ấp Lê Văn Quới"]]],
["Xã Cầu Kè","tv",9.865,106.06,[["Khách sạn nhà cổ Cầu Kè",0,"0913 006 405","Khóm 2"],["SuonSia Homestay",0,"0939 299 278","22/2 ấp Bà My"],["Nhà hàng – Khách sạn Sỹ Điền",0,"0294 3714 887","19A Hương lộ 32, ấp Bà My"]]],
["Xã Nhị Long","tv",10.02,106.18,[["Mekong Garden Homestay",0,"0975 039 568","Ấp Đon"]]],
["Phường Bến Tre","bt",10.24,106.368,[["Bến Tre Riverside Resort",0,"0275 3545 454","Số 708 đường Nguyễn Văn Tư"],["Khách sạn Huỳnh Thảo",0,"0275 3617 617","69C Đồng Văn Cống"],["Khách sạn Đại An",0,"0275 3512 050","Số 234-D8 Hùng Vương"],["Khách sạn Sao Mai",0,"0275 3823 679","Số 106C ấp Bình Thành"],["Homestay Vườn Dừa",0,"0918 723 009","Ấp Thanh Sơn 4"],["Khách sạn S6 Galaxy",0,"039 5666 114","65E2 KP Mỹ Tân"],["Nhà hàng – Khách sạn Mekong",0,"0275 3837 179","Số 232-239/A1 đại lộ Đồng Khởi"],["Khách sạn Nguyệt Minh",0,"0919 601 667","77E KP Mỹ Tân"]]],
["Phường An Hội","bt",10.235,106.377,[["Khách sạn Diamond Stars Bến Tre",4,"0275 3748 888","140 đường Hùng Vương"],["Khách sạn – Nhà hàng Hùng Vương",0,"0275 3822 408","148 Hùng Vương"],["Khách sạn Oasis",0,"0938 177 156","Số 151C ấp Mỹ An C"],["Homestay Năm Bình",0,"0974 019 391","Long Thành"],["Homestay Xóm Dừa Nước",0,"0905 595 607","Lộ Cầu Nhà Việc, ấp 3"],["Vườn Xanh Farmstay",0,"0903 857 607","Ấp 3, Phú Nhuận"],["Khách sạn Việt Úc",3,"0275 3511 888","144 Hùng Vương"],["Green Homestay",0,"0766 666 449","Cầu Nhà Việc"],["Hide Away Homestay",0,"0275 3822 233","Đường 19 tháng 5"],["Khách sạn Hương Phúc",0,"0275 2461 139","Số 09 đường số 4, khu tái định cư"],["Khách sạn Hàm Luông",3,"0275 3560 560","Số 200C Hùng Vương"]]],
["Phường Sơn Đông","bt",10.255,106.35,[["Khách sạn Bảo Ngân",0,"0945 860 496","48A3 KP Bình Khởi"],["Khách sạn Hoa Dừa",0,"0275 3833 353","323/1 ấp 1"]]],
["Phường Phú Khương","bt",10.248,106.39,[["Khách sạn Kim Cương",0,"0933 888 688","Số 1B7 Đoàn Hoàng Minh"],["Khách sạn Đông Nam Á 1",0,"0902 017 249","180A1 đại lộ Đồng Khởi"],["Khách sạn Đông Nam Á 2",0,"0902 017 249","333 đại lộ Đồng Khởi"],["Homestay Ba Danh",0,"0989 217 902","11D ấp 3"],["Homestay Duyên Quê",0,"0946 906 760","280D ấp 4"],["Homestay Hạ Thảo",0,"0938 177 156","Ấp 3"],["Homestay Mười Nở",0,"0347 004 069","216A ấp Nhơn An"],["Homestay Nguyệt Quế",0,"0982 083 138","75D ấp 4"],["Homestay Thanh Xuân",0,"0947 330 287","Ấp Nhơn Nghĩa"],["Khách sạn Quê Hương Coconut",0,"0903 399 737","10F3 Nguyễn Thị Định"],["Khách sạn Trường Thịnh",0,"0275 3833 933","500A2 Nguyễn Thị Định"],["Khách sạn Vạn Ngọc",0,"0912 226 292","KP6"],["Nhà nghỉ 89",0,"0275 3701 873","477 Nguyễn Huệ"],["Nhà nghỉ Anh Quốc",0,"0918 458 363","Phường Phú Khương"]]],
["Xã Phú Túc","bt",10.31,106.285,[["Forever Green Resort",3,"0275 3618 618","Ấp Phú Khương"],["Homestay Quốc Phương Resort",0,"0987 725 107","293, tổ 17, ấp Phú Xuân"],["La Villa de Coco Bến Tre",0,"0949 922 050","Ấp Phú Khương"],["Cona Hotel Cồn Phụng",0,"0918 267 715","Ấp 10"],["Khách sạn Thảo Nhi",0,"0919 868 077","12/1 ấp 1, Tân Thạch"],["Nhà nghỉ Anh Đào",0,"0275 3869 799","Xã Phú Túc"]]],
["Xã Sơn Hòa","bt",10.3,106.24,[["Cocohut Homestay",0,"0902 566 516","Ấp Hòa Trung"]]],
["Xã An Khánh","bt",10.285,106.32,[["Homestay Làng Bè",0,"0985 522 288","81B/6B ấp An Thới B"],["Homestay Làng Xanh",0,"0948 008 289","111D tỉnh lộ 883, An Phú Thạnh"],["Bến Tre Garden Farmstay",0,"0328 944 788","10 ấp Phước Xuân"],["Homestay vườn dâu An Khánh",0,"0942 151 416","144A/5 ấp 5"]]],
["Xã Thành Triệu","bt",10.27,106.35,[["Homestay Cocoland",0,"0949 922 050","Tổ 3, ấp Phước Hòa"],["Homestay Về Nhà",0,"0908 590 585","Ấp Phước Lễ"],["Nghênh Xuân Farmstay",0,"0933 888 688","Xã Thành Triệu"]]],
["Xã Giao Long","bt",10.33,106.41,[["Homestay Hồng Thái Riverside",0,"0914 557 386","Ấp Quới Hòa Tây"]]],
["Xã Phú Thuận","bt",10.27,106.5,[["Homestay Út Trinh – Cồn Tam Hiệp",0,"0919 002 505","Tổ 9, ấp 1"]]],
["Xã Chợ Lách","bt",10.26,106.13,[["Homestay Hạnh Phúc",0,"0902 230 703","Ấp Long Hiệp"],["Homestay Hoa Vương",0,"0905 500 460","819/10 ấp Bình An A"],["Homestay Jardin du Mekong",0,"0905 652 578","16/66 ấp Định Bình"],["Homestay Năm Hiền",0,"0909 021 274","55/10 ấp Bình An A"],["Khách sạn Rooster Mekong",0,"0275 2466 789","Ấp An Hòa, Long Thới"],["Nhà nghỉ Vân Anh",0,"0944 779 029","Khu phố 1"]]],
["Xã Vĩnh Thành","bt",10.235,106.18,[["Homestay Nguyễn Gia",0,"0919 549 559","9/16 ấp Thanh Tân"],["Homestay Việt Hải",0,"0918 820 153","125 ấp Vĩnh Hưng 2"]]],
["Xã Tân Thành Bình","bt",10.17,106.29,[["Homestay Cái Cấm",0,"0919 574 002","Ấp Tân Long 3"]]],
["Xã Mỏ Cày","bt",10.12,106.33,[["Coconut Homestay",0,"0903 962 257","66 ấp Tân Phước"],["Khách sạn Ánh Hồng (Mỏ Cày)",0,"0909 495 499","81A QL60, khu phố 7"],["Khách sạn Huỳnh",0,"0275 3841 643","33 Nguyễn Đình Chiểu, khu phố 3"]]],
["Xã Châu Hòa","bt",10.2,106.49,[["Ecoco Home",0,"0275 6599 822","Ấp Thới An"]]],
["Xã Lương Phú","bt",10.17,106.42,[["Homestay Cocolodge",0,"0387 087 711","405 ấp 3"],["Mango Home Riverside",0,"0275 3511 958","Ấp Nghĩa Huấn"]]],
["Xã Lương Hòa","bt",10.2,106.43,[["Khách sạn Hùng Long",0,"0275 3862 379","Ấp 1"]]],
["Xã Giồng Trôm","bt",10.15,106.47,[["Nhà nghỉ Thanh Xuân (Giồng Trôm)",0,"0917 022 770","Ấp Bình An"],["Nhà nghỉ Phương Uyên",0,"0942 217 739","Bình Thành"]]],
["Xã Tân Hào","bt",10.115,106.48,[["Maison du Pays de Bến Tre",0,"0935 537 763","239 ấp 1A"]]],
["Xã Phước Long","bt",10.14,106.43,[["Mekong Home Bến Tre",0,"0987 299 718","Ấp 9"]]],
["Xã Bình Đại","bt",10.19,106.7,[["Khách sạn Bình Đại",2,"0275 2239 666","Nguyễn Thị Định, ấp Bình Hòa"],["Nhà nghỉ Toàn Mỹ",0,"0275 3742 663","37/11 khu phố 3"],["Khách sạn 33",0,"0916 455 033","Ấp Bình Thuận"]]],
["Xã Thạnh Trị","bt",10.16,106.66,[["Khách sạn Phương Trang",0,"0917 819 181","Ấp 4, Định Trung"]]],
["Xã Thạnh Phước","bt",10.12,106.76,[["Homestay Người Giữ Rừng",0,"0911 322 767","Ấp Tân An"]]],
["Xã Thới Thuận","bt",10.15,106.81,[["Homestay Cồn Bà Tư",0,"0977 978 620","85 ấp Thới Hòa 2"]]],
["Xã Ba Tri","bt",10.04,106.6,[["Khách sạn Happy Garden",0,"0913 787 030","Số 30 đường 19/5, khu phố 5"],["Khách sạn MMO",0,"0327 652 727","Khu đô thị Việt Sin"],["Khách sạn Mỹ Thành",0,"0987 024 900","Khu đô thị Việt Sin"],["Nhà nghỉ Thanh Thảo",0,"0275 3850 010","11 Nguyễn Đình Chiểu, khu phố 2"],["Homestay Năm Sơn",0,"0902 222 603","294/VĐT, Vĩnh Đức Trung"],["Khách sạn Thiên Phúc",0,"0918 433 995","Tổ 18, khu phố 5"],["Nhà nghỉ Maria Hotel",0,"0918 881 006","15 Nguyễn Thị Định"]]],
["Xã Thạnh Phú","bt",9.95,106.53,[["Khách sạn Cửu Long (Thạnh Phú)",0,"0986 934 168","Ấp Thạnh Hòa A"],["Homestay Chín Sông",0,"0944 588 539","251/2 ấp Thạnh Quí B"]]],
["Xã Tân Phong","bt",9.98,106.47,[["Khách sạn Thảo Anh",0,"0934 327 990","137/4 ấp Thạnh B"]]],
["Xã Thạnh Hải","bt",9.87,106.65,[["Khách sạn Au Soo Khoon",0,"0375 351 056","266/1 ấp Thạnh Lợi"],["Nhà nghỉ Hoàng Lang",0,"0918 267 651","Ấp Thạnh Hải"],["Nhà nghỉ Minh Hiếu",0,"0977 312 241","Ấp Thạnh Hải"],["Nhà nghỉ Vạn Phúc",0,"0966 033 866","38 ấp Thạnh Hải"],["Nhà nghỉ Bảo Ngọc",0,"0917 642 339","188/2 ấp Thạnh Hưng"]]]
];
// Thông tin bổ sung đã kiểm chứng từ các trang du lịch (giá tham khảo, tiện ích, mô tả, điểm đánh giá)
const X={
"Khách sạn Sài Gòn Vĩnh Long":{p:977000,am:["pool","bf","park","rest"],d:"Khách sạn 4 sao đầu tiên của Vĩnh Long, ngay trung tâm, gần Bảo tàng tỉnh. Có hồ bơi ngoài trời, nhà hàng, bar, sân vườn và ăn sáng buffet.",r:"7,4/10 · ViaMichelin (48 đánh giá)",rm:["Phòng Superior","Phòng gia đình"],src:"vietnambooking.com, viamichelin.com, expedia.com",h:1},
"Khách sạn Cửu Long":{am:["rest"],d:"Khách sạn 3 sao lâu năm ở trung tâm, nổi tiếng nhờ phục vụ tận tình.",src:"toplist.vn",h:2},
"Khách sạn Ngũ Long":{p:450000,am:["rest"],d:"Từ tầng cao có thể ngắm toàn cảnh thành phố về đêm.",src:"toplist.vn, limoutrip.com",h:4},
"Khách sạn Tài Nguyên":{p:400000,d:"Khách sạn giá vừa phải ở khu Mậu Thân.",src:"limoutrip.com",h:9},
"Khách sạn Phượng Hoàng":{p:300000,d:"Khách sạn bình dân ngay trung tâm, gần chợ và bến đò.",src:"limoutrip.com",h:9},
"Khách sạn Ngọc Trang":{d:"Giá rẻ, thuận tiện đi cù lao An Bình, Văn Thánh Miếu, chùa Tiên Châu.",src:"vietnambooking.com",h:8},
"Khách sạn Mekong Star":{am:["park"],d:"Có sân vườn, sảnh chung, sân hiên và chỗ đậu xe riêng miễn phí.",src:"booking.com, toiphuot.net",h:6},
"Khách sạn Phước Thành IV":{d:"Phù hợp khách đi công tác, nằm trên đường Nguyễn Huệ.",src:"vinhlongtoplist.com",h:6},
"Ruby Hotel Vĩnh Long":{d:"Được du khách đánh giá tốt, giá tầm trung.",src:"mia.vn",h:5},
"Mekong Riverside Homestay":{am:["river","spa","rest"],d:"Homestay trên cù lao An Bình, hoạt động từ năm 2006. Có spa, xông hơi, bồn tắm ngoài trời, nhà hàng truyền thống và tour ghe.",r:"8,9/10 · ViaMichelin (596 đánh giá)",src:"booking.com, viamichelin.com, airbnb.com",h:2},
"Bình An Village":{p:500000,am:["river"],d:"Làng nghỉ dưỡng ven sông ở Long Hồ, giá mềm.",src:"expedia.com",h:5},
"Khách sạn Diamond Stars Bến Tre":{p:1265000,am:["pool","spa","gym","bf","rest"],d:"Khách sạn 4 sao cạnh sông Bến Tre, gần Bảo tàng tỉnh. Có hồ bơi ngoài trời, gym, spa, phòng hội nghị và ăn sáng buffet Á – Âu.",rm:["Phòng Deluxe","Phòng gia đình"],src:"vietnambooking.com, travelocity.com, trip.com",h:1},
"Khách sạn Hàm Luông":{p:500000,am:["pool","spa","gym","river","rest"],d:"Khách sạn 3 sao đầu tiên của Bến Tre với 66 phòng, đối diện sông Bến Tre. Có hồ bơi, xông hơi, massage, jacuzzi, phòng gym và cà phê sân thượng.",r:"8,4/10 · Foody",src:"toplist.vn, vietnambooking.com, foody.vn",h:2},
"Khách sạn Việt Úc":{am:["river","rest"],d:"Khách sạn 3 sao 9 tầng trên khuôn viên gần 7.000 m² ven sông Bến Tre, nhiều nhà hàng, phục vụ được gần 900 khách cùng lúc.",r:"7,1/10 · Foody",src:"vietnambooking.com, foody.vn",h:3},
"Khách sạn – Nhà hàng Hùng Vương":{am:["rest","bf","river"],d:"Có nhà hàng buffet, phòng nhìn ra phố hoặc sông, quầy tour, cho thuê xe đạp và karaoke.",src:"booking.com",h:4},
"Forever Green Resort":{p:1900000,am:["river","pool","rest"],d:"Resort 3 sao ven sông Tiền ở Phú Túc, không gian xanh, yên tĩnh.",src:"vinhlong.gov.vn, travelocity.com",h:1},
"Cona Hotel Cồn Phụng":{am:["pool","rest"],d:"Nằm trong khu du lịch Cồn Phụng, phòng rộng, có hồ bơi nhỏ, giá hợp lý.",src:"foody.vn",h:3},
"Mango Home Riverside":{p:800000,am:["river","rest"],d:"Khu nghỉ dưỡng sinh thái giữa vườn nhiệt đới bên sông Hàm Luông. Có lớp nấu ăn, tour thuyền, đạp xe thăm làng nghề.",src:"homecredit.vn, booking.com",h:2},
"Mekong Home Bến Tre":{am:["river"],d:"Homestay gia đình bên sông Hàm Luông, miễn phí xe đạp và wifi.",src:"booking.com",h:4},
"Khách sạn Cửu Long Trà Vinh":{p:400000,am:["rest"],d:"Khách sạn 3 sao với 53 phòng, có phòng họp, nhà hàng món Việt và Âu, quán cà phê.",src:"mytour.vn, mia.vn",h:1},
"Khách sạn Thanh Trà":{d:"Khách sạn hiện đại ở trung tâm TP. Trà Vinh cũ, giá hợp lý.",src:"mia.vn, mytour.vn",h:2},
"Khách sạn Bích Ngoan":{am:["park"],d:"Khai trương năm 2022, gần Công viên trung tâm và Nhà thi đấu.",r:"7,8/10 · Trip.com",src:"trip.com, toplist.vn",h:3},
"Khách sạn Mỹ Cảng":{d:"Thiết kế tân cổ điển, gần khu công nghiệp Long Đức.",src:"toplist.vn",h:4},
"Khách sạn Gia Hòa II":{d:"Khách sạn bình dân, vị trí thuận tiện, gần chùa Ông và Vincom Trà Vinh.",src:"mia.vn, expedia.com",h:4},
"Mekong Garden Homestay":{am:["river"],d:"Bungalow giữa vườn, sông nước yên bình ở Càng Long cũ.",src:"mytour.vn",h:5}
};
const REG={vl:"Vĩnh Long",bt:"Bến Tre (cũ)",tv:"Trà Vinh (cũ)"};
const RC={vl:["#0b3a33","#2f7a68"],bt:["#3f7d2c","#9cc25a"],tv:["#9a6a2c","#e3b25a"]};
const TY={ks:"Khách sạn",rs:"Resort",hs:"Homestay",nn:"Nhà nghỉ"};
const AM={pool:"Hồ bơi",spa:"Spa",gym:"Phòng gym",bf:"Ăn sáng",river:"View sông",park:"Đậu xe",rest:"Nhà hàng"};
const PR=[["all","Tất cả"],["lo","Dưới 500.000đ"],["mid","500.000 – 1 triệu"],["hi","Trên 1 triệu"]];
const ST=[["all","Tất cả"],["4","4 sao"],["3","3 sao"],["2","2 sao"],["1","1 sao"]];
const SIGHTS=[["Cầu Mỹ Thuận",10.274,105.911,"Biểu tượng nối đôi bờ sông Tiền","Cầu Mỹ Thuận"],["Cù lao An Bình",10.268,105.99,"Vườn trái cây, homestay, đi ghe","Cù lao An Bình Vĩnh Long"],["Văn Thánh Miếu",10.238,105.983,"Di tích cổ giữa thành phố","Văn Thánh Miếu Vĩnh Long"],["Chùa Tiên Châu",10.262,105.978,"Ngôi chùa cổ trên cù lao","Chùa Tiên Châu Vĩnh Long"],["Lò gạch Mang Thít",10.19,106.09,"Vương quốc gạch gốm đỏ","Làng gốm Mang Thít"],["Cồn Phụng",10.33,106.34,"Cồn dừa, đờn ca tài tử","Cồn Phụng Bến Tre"],["Khu lưu niệm Nguyễn Đình Chiểu",10.04,106.6,"Di tích ở Ba Tri","Khu lưu niệm Nguyễn Đình Chiểu Ba Tri"],["Ao Bà Om",9.914,106.312,"Ao cổ thụ, chùa Âng kề bên","Ao Bà Om Trà Vinh"],["Biển Ba Động",9.66,106.57,"Bãi biển hoang sơ","Biển Ba Động Trà Vinh"]];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase();
const typeOf=n=>/homestay|farmstay|home\b|lodge|nông trại|garden homestay/i.test(n)?"hs":/resort|villa|maison|village/i.test(n)?"rs":/nhà nghỉ|nhà khách/i.test(n)?"nn":"ks";
const H=[];
A.forEach(([area,r,la,lo,items])=>items.forEach(([n,s,tel,ad],k)=>{const x=X[n]||{};const a=k*2.399;const rad=.004+.0022*Math.sqrt(k);
 H.push({id:H.length,n,s,tel,ad,area,r,t:typeOf(n),lat:la+Math.sin(a)*rad,lng:lo+Math.cos(a)*rad,p:x.p||0,am:x.am||[],d:x.d||"",rt:x.r||"",rm:x.rm||[],src:x.src||"",hot:x.h||(10-s)+10})}));
const full=h=>`${h.ad}, ${h.area}, tỉnh Vĩnh Long`;
const gq=h=>encodeURIComponent(`${h.n}, ${h.ad.replace(/\s*\(.*?\)/g,"")}, ${h.area}, Vĩnh Long`);
const gmap=h=>"https://www.google.com/maps/search/?api=1&query="+gq(h);
const gdir=h=>"https://www.google.com/maps/dir/?api=1&destination="+gq(h);
const ghot=h=>"https://www.google.com/travel/search?q="+encodeURIComponent(h.n+" "+(h.r==="vl"?"Vĩnh Long":h.r==="bt"?"Bến Tre":"Trà Vinh"));
const vnd=p=>p?"từ "+p.toLocaleString("vi-VN")+"đ":"Liên hệ để biết giá";
const stars=s=>s?"★".repeat(s)+`<span class="small" style="letter-spacing:0"> ${s} sao</span>`:`<span class="small">Chưa xếp hạng sao</span>`;
let fav=new Set();try{fav=new Set(JSON.parse(localStorage.getItem("vlFav2")||"[]"))}catch(e){}
const saveFav=()=>{try{localStorage.setItem("vlFav2",JSON.stringify([...fav]))}catch(e){}};
const st={q:"",r:"all",area:"all",t:"all",s:"all",pr:"all",am:new Set(),fav:false,sort:"hot",lim:24,sel:null};
$("#stN").textContent=H.length;$("#stA").textContent=A.length;
// ngày mặc định
const iso=d=>d.toISOString().slice(0,10);const t0=new Date();t0.setDate(t0.getDate()+7);const t1=new Date(t0);t1.setDate(t1.getDate()+1);
$("#d1").value=iso(t0);$("#d2").value=iso(t1);$("#d1").min=iso(new Date());
$("#d1").addEventListener("change",()=>{$("#d2").min=$("#d1").value;if($("#d2").value<=$("#d1").value){const d=new Date($("#d1").value);d.setDate(d.getDate()+1);$("#d2").value=iso(d)}});
const nights=()=>Math.max(1,Math.round((new Date($("#d2").value)-new Date($("#d1").value))/864e5)||1);
const chips=(el,arr,key,multi)=>{el.innerHTML=arr.map(([k,v])=>`<button class="chip" type="button" data-k="${key}" data-v="${k}" aria-pressed="${multi?st[key].has(k):st[key]===k}">${esc(v)}</button>`).join("");
 el.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{if(multi){st[key].has(b.dataset.v)?st[key].delete(b.dataset.v):st[key].add(b.dataset.v);b.setAttribute("aria-pressed",st[key].has(b.dataset.v))}else{st[key]=b.dataset.v;el.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));if(key==="r"){st.area="all";areas()}}st.lim=24;render()}))};
chips($("#fReg"),[["all","Tất cả"],...Object.entries(REG)],"r");chips($("#fType"),[["all","Tất cả"],...Object.entries(TY)],"t");chips($("#fStar"),ST,"s");chips($("#fPrice"),PR,"pr");chips($("#fAm"),Object.entries(AM),"am",true);
function areas(){const l=A.filter(a=>st.r==="all"||a[1]===st.r);$("#fArea").innerHTML=`<option value="all">Tất cả xã, phường (${l.length})</option>`+l.map(a=>`<option value="${esc(a[0])}">${esc(a[0])} (${a[4].length})</option>`).join("");$("#fArea").value=st.area}
areas();
$("#fArea").addEventListener("change",e=>{st.area=e.target.value;st.lim=24;render()});
$("#favOnly").addEventListener("click",e=>{st.fav=!st.fav;e.currentTarget.setAttribute("aria-pressed",st.fav);st.lim=24;render()});
$("#sort").addEventListener("change",e=>{st.sort=e.target.value;render()});
$("#q").addEventListener("input",e=>{st.q=e.target.value;st.lim=24;render()});
$("#sform").addEventListener("submit",e=>{e.preventDefault();render();document.getElementById("ketqua").scrollIntoView()});
$("#moreBtn").addEventListener("click",()=>{st.lim+=24;render()});
$("#reset").addEventListener("click",()=>{Object.assign(st,{q:"",r:"all",area:"all",t:"all",s:"all",pr:"all",fav:false,lim:24});st.am.clear();$("#q").value="";$("#favOnly").setAttribute("aria-pressed",false);
 chips($("#fReg"),[["all","Tất cả"],...Object.entries(REG)],"r");chips($("#fType"),[["all","Tất cả"],...Object.entries(TY)],"t");chips($("#fStar"),ST,"s");chips($("#fPrice"),PR,"pr");chips($("#fAm"),Object.entries(AM),"am",true);areas();render()});
const art=(h,big)=>{const [a,b]=RC[h.r];const id="g"+h.id+(big?"b":"");
 const fg=h.t==="ks"?`<rect x="200" y="40" width="58" height="110" rx="3" fill="#ffffff26"/><rect x="262" y="66" width="44" height="84" rx="3" fill="#ffffff33"/><g fill="#ffe2a0">${[0,1,2,3,4].map(r=>[0,1,2].map(c=>`<rect x="${207+c*17}" y="${50+r*18}" width="8" height="9" opacity="${(r+c+h.id)%3?0.9:0.35}"/>`).join("")).join("")}</g>`
 :h.t==="rs"?`<path d="M180 150 L240 96 L300 150z" fill="#ffffff33"/><rect x="198" y="122" width="84" height="28" fill="#ffffff26"/><rect x="150" y="146" width="180" height="6" rx="3" fill="#9fe3ff66"/>`
 :h.t==="hs"?`<path d="M196 150 L246 104 L296 150z" fill="#3a2414bb"/><rect x="212" y="126" width="68" height="24" fill="#f3e2c0aa"/><path d="M140 150 C142 120 146 98 144 80" stroke="#2a1d12" stroke-width="5" fill="none"/><path d="M144 80 q-30 -6 -48 14 q24 -20 48 -10 M144 80 q30 -6 50 12 q-26 -18 -50 -8" fill="#173a22"/>`
 :`<rect x="206" y="92" width="80" height="58" rx="3" fill="#ffffff2b"/><rect x="236" y="120" width="18" height="30" fill="#ffe2a0aa"/>`;
 return `<svg viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="160" fill="url(#${id})"/><circle cx="${60+(h.id*37)%120}" cy="52" r="20" fill="#e8643f" opacity=".85"/>${fg}<path d="M0 148 q40 -8 80 0 t80 0 t80 0 t80 0 V160 H0z" fill="#00000038"/></svg>`};
function filtered(){const q=norm(st.q.trim());
 let r=H.filter(h=>(st.r==="all"||h.r===st.r)&&(st.area==="all"||h.area===st.area)&&(st.t==="all"||h.t===st.t)&&(st.s==="all"||h.s===+st.s)
  &&(st.pr==="all"||(h.p&&(st.pr==="lo"?h.p<500000:st.pr==="mid"?h.p>=500000&&h.p<=1000000:h.p>1000000)))
  &&[...st.am].every(a=>h.am.includes(a))&&(!st.fav||fav.has(h.id))
  &&(!q||norm([h.n,h.ad,h.area,REG[h.r],TY[h.t],h.d,h.am.map(a=>AM[a]).join(" ")].join(" ")).includes(q)));
 const P=h=>h.p||(st.sort==="pa"?1e12:-1);
 r.sort(st.sort==="pa"?(a,b)=>P(a)-P(b):st.sort==="pd"?(a,b)=>P(b)-P(a):st.sort==="nm"?(a,b)=>a.n.localeCompare(b.n,"vi"):st.sort==="star"?(a,b)=>b.s-a.s||a.hot-b.hot:(a,b)=>a.hot-b.hot||b.s-a.s||a.id-b.id);return r}
function card(h){return `<article class="card">
 <div style="position:relative"><button class="ph" data-o="${h.id}" aria-label="Xem chi tiết ${esc(h.n)}">${art(h)}<span class="tag">${esc(TY[h.t])} · ${esc(REG[h.r])}</span></button>
 <button class="fav" data-f="${h.id}" aria-label="Lưu ${esc(h.n)}" aria-pressed="${fav.has(h.id)}">${fav.has(h.id)?"♥":"♡"}</button></div>
 <div class="cb"><h3>${esc(h.n)}</h3><div class="meta"><span class="stars">${stars(h.s)}</span>${h.rt?`<span class="rate">${esc(h.rt.split(" ·")[0])}</span>`:""}</div>
 <div class="small" style="color:var(--ink)">${esc(h.ad)}, ${esc(h.area)}</div>
 ${h.am.length?`<div class="am">${h.am.map(a=>`<span>${AM[a]}</span>`).join("")}</div>`:""}
 <div class="meta"><span class="price">${esc(vnd(h.p))}</span>${h.p?"<span>/ đêm</span>":""}</div>
 <div class="acts"><button class="btn sm" data-o="${h.id}">Xem chi tiết</button><a class="btn ghost sm" target="_blank" rel="noopener" href="${gmap(h)}">Google Maps</a></div></div></article>`}
function render(){const r=filtered();
 $("#cnt").textContent=`${r.length} nơi lưu trú`+(st.q?` khớp “${st.q}”`:"")+` · ${nights()} đêm, ${$("#gs").value}`;
 $("#list").innerHTML=r.length?r.slice(0,st.lim).map((h,i)=>card(h).replace('<article class="card">',`<article class="card" style="--i:${i%24}">`)).join(""):`<div class="empty"><h3>Chưa tìm thấy nơi phù hợp</h3><p class="small">Thử bỏ bớt bộ lọc, hoặc tìm trên <a target="_blank" rel="noopener" href="https://www.google.com/travel/search?q=${encodeURIComponent((st.q||"khách sạn")+" Vĩnh Long")}">Google Hotels</a>.</p></div>`;
 $("#moreBtn").style.display=r.length>st.lim?"":"none";$("#moreBtn").textContent=`Xem thêm (${Math.max(0,r.length-st.lim)} nơi)`;
 bind($("#list"));draw(r)}
function bind(root){root.querySelectorAll("[data-f]").forEach(b=>b.addEventListener("click",()=>{const i=+b.dataset.f;fav.has(i)?fav.delete(i):fav.add(i);saveFav();toast(fav.has(i)?"Đã lưu vào danh sách yêu thích":"Đã bỏ khỏi danh sách");render()}));
 root.querySelectorAll("[data-o]").forEach(b=>b.addEventListener("click",()=>openD(+b.dataset.o)))}
const km=(a,b,c,d)=>{const R=6371,r=x=>x*Math.PI/180;const h=Math.sin(r(c-a)/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(r(d-b)/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
let lastF=null;
function openD(i){const h=H[i];lastF=document.activeElement;const n=nights();
 const near=SIGHTS.map(s=>[s,km(h.lat,h.lng,s[1],s[2])]).sort((a,b)=>a[1]-b[1]).slice(0,4);
 const same=H.filter(x=>x.area===h.area&&x.id!==h.id).slice(0,4);
 $("#dlg").innerHTML=`<div class="ph" style="position:relative">${art(h,1)}<span class="tag">${esc(TY[h.t])} · ${esc(REG[h.r])}</span><button class="x" id="xBtn" aria-label="Đóng">×</button></div>
 <div class="db"><div><h2 id="dT" style="font-size:clamp(26px,3.4vw,36px)">${esc(h.n)}</h2><div class="meta" style="margin-top:8px"><span class="stars">${stars(h.s)}</span>${h.rt?`<span class="rate">${esc(h.rt)}</span>`:""}</div></div>
 <div class="dgrid"><div style="display:grid;gap:16px">
  <div class="sec"><h4>Giới thiệu</h4><p style="margin:0">${esc(h.d||`${TY[h.t]} tại ${h.area}, có trong danh bạ lưu trú của tỉnh Vĩnh Long. Gọi trực tiếp để hỏi loại phòng, giá và tiện ích.`)}</p></div>
  <div class="sec"><h4>Loại phòng và giá</h4>${h.rm.length?`<p style="margin:0 0 6px">${h.rm.map(esc).join(" · ")}</p>`:""}<p style="margin:0">${h.p?`Giá tham khảo <b class="price">${vnd(h.p)}</b>/đêm · ước tính ${n} đêm ≈ <b>${(h.p*n).toLocaleString("vi-VN")}đ</b>`:"Chưa có giá công khai. Liên hệ khách sạn hoặc xem Google Hotels."}</p></div>
  ${h.am.length?`<div class="sec"><h4>Tiện ích</h4><div class="am">${h.am.map(a=>`<span>${AM[a]}</span>`).join("")}</div></div>`:""}
  <div class="sec"><h4>Chính sách thường gặp</h4><dl class="kv"><dt>Nhận phòng</dt><dd>từ 14:00</dd><dt>Trả phòng</dt><dd>trước 12:00</dd><dt>Giấy tờ</dt><dd>CCCD hoặc hộ chiếu</dd><dt>Hủy phòng</dt><dd>Theo quy định của từng nơi, hỏi khi đặt</dd></dl></div>
  <div class="sec"><h4>Đánh giá</h4><p style="margin:0">${h.rt?`${esc(h.rt)}. Xem nhận xét đầy đủ trên Google Maps hoặc Google Hotels.`:"Chưa có điểm tổng hợp. Xem nhận xét của khách trên Google Maps."}</p></div>
 </div><div style="display:grid;gap:16px;align-content:start">
  <div class="note"><dl class="kv"><dt>Địa chỉ</dt><dd>${esc(full(h))}</dd><dt>Điện thoại</dt><dd>${h.tel?h.tel.split(" · ").map(t=>`<a href="tel:${esc(t.replace(/\s/g,""))}"><b>${esc(t)}</b></a>`).join("<br>"):"Chưa có"}</dd></dl></div>
  <a class="btn" target="_blank" rel="noopener" href="${gmap(h)}">Xem trên Google Maps</a>
  <a class="btn ghost" target="_blank" rel="noopener" href="${gdir(h)}">Chỉ đường đến đây</a>
  <a class="btn gold" target="_blank" rel="noopener" href="${ghot(h)}">So sánh giá trên Google Hotels</a>
  <button class="btn ghost" id="favD" type="button">${fav.has(h.id)?"♥ Đã lưu":"♡ Lưu nơi này"}</button>
  <div class="sec near"><h4>Điểm tham quan gần</h4><ul>${near.map(([s,d])=>`<li><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s[4])}">${esc(s[0])}</a><span>≈ ${d<1?"<1":Math.round(d)} km</span></li>`).join("")}</ul><p class="small" style="margin:6px 0 0">Khoảng cách đường thẳng, ước tính theo xã/phường.</p></div>
  ${same.length?`<div class="sec"><h4>Cùng khu vực</h4>${same.map(x=>`<button class="chip" data-o="${x.id}" style="margin:0 6px 6px 0">${esc(x.n)}</button>`).join("")}</div>`:""}
 </div></div>
 <p class="small" style="margin:0">Nguồn: vinhlong.gov.vn${h.src?" · "+esc(h.src):""}. Thông tin có thể đã thay đổi, vui lòng gọi xác nhận.</p></div>`;
 $("#ov").classList.add("open");document.body.style.overflow="hidden";$("#xBtn").focus();
 $("#xBtn").addEventListener("click",closeD);
 $("#favD").addEventListener("click",e=>{fav.has(h.id)?fav.delete(h.id):fav.add(h.id);saveFav();e.currentTarget.textContent=fav.has(h.id)?"♥ Đã lưu":"♡ Lưu nơi này";render()});
 $("#dlg").querySelectorAll("[data-o]").forEach(b=>b.addEventListener("click",()=>openD(+b.dataset.o)));
 st.sel=h.id;draw()}
function closeD(){$("#ov").classList.remove("open");document.body.style.overflow="";if(lastF)lastF.focus()}
$("#ov").addEventListener("click",e=>{if(e.target.id==="ov")closeD()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#ov").classList.contains("open"))closeD()});
const S=$("#map");let cur=H;
function draw(r){if(r)cur=r;const W=S.clientWidth,Ht=S.clientHeight;if(!W)return;
 const L0=105.75,L1=106.88,B0=9.55,B1=10.4,x=g=>(g-L0)/(L1-L0)*W,y=l=>(B1-l)/(B1-B0)*Ht,sm=W<480;
 const P=pts=>pts.map(([a,b])=>x(a).toFixed(1)+" "+y(b).toFixed(1)).join(" L");
 const zone=(pts,c)=>`<path d="M${P(pts)}Z" fill="${c}" opacity=".13" stroke="${c}" stroke-opacity=".35"/>`;
 const river=(pts,w)=>`<path d="M${P(pts)}" fill="none" stroke="#c99a5a" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/>`;
 const lbl=(t,a,b)=>`<text x="${x(a)}" y="${y(b)}" font-size="${sm?12:15}" font-weight="700" fill="currentColor" text-anchor="middle" font-family="Playfair Display,serif">${t}</text>`;
 S.style.color=getComputedStyle(document.body).color;
 S.innerHTML=zone([[105.77,10.34],[106.02,10.34],[106.2,10.2],[106.16,10.05],[106.0,9.93],[105.78,9.98]],"#0b3a33")
 +zone([[106.1,10.36],[106.45,10.36],[106.86,10.2],[106.82,10.0],[106.7,9.83],[106.45,9.95],[106.2,10.15]],"#3f7d2c")
 +zone([[106.0,9.98],[106.2,10.1],[106.45,9.95],[106.65,9.78],[106.6,9.58],[106.35,9.6],[106.05,9.8]],"#9a6a2c")
 +river([[105.75,10.31],[105.92,10.275],[106.1,10.31],[106.4,10.33],[106.86,10.25]],11)
 +river([[106.0,10.255],[106.13,10.17],[106.35,10.02],[106.55,9.9],[106.75,9.74]],9)
 +river([[106.2,10.27],[106.36,10.22],[106.55,10.1],[106.8,9.95]],6)
 +river([[105.75,10.12],[105.92,9.95],[106.15,9.8],[106.4,9.62]],10)
 +lbl("Vĩnh Long",105.95,10.12)+lbl("Bến Tre",106.56,10.2)+lbl("Trà Vinh",106.3,9.72)+lbl("Biển Đông",106.82,9.66)
 +(()=>{const g={};cur.forEach(h=>{(g[h.area]=g[h.area]||[]).push(h)});const selA=st.sel!=null?H[st.sel].area:(st.area_hl||st.area);
   const C=Object.entries(g).map(([ar,l])=>{const a=A.find(z=>z[0]===ar);return {ar,l,a,px:x(a[3]),py:y(a[2]),rr:Math.min(sm?16:22,(sm?7:9)+Math.sqrt(l.length)*(sm?1.6:2.2))}});
   for(let it=0;it<60;it++)for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const p=C[i],q=C[j];let dx=q.px-p.px,dy=q.py-p.py,d=Math.hypot(dx,dy)||.01,m=p.rr+q.rr+3;if(d<m){const k=(m-d)/2/d;p.px-=dx*k;p.py-=dy*k;q.px+=dx*k;q.py+=dy*k}}
   C.forEach(c=>{c.px=Math.max(c.rr+2,Math.min(W-c.rr-2,c.px));c.py=Math.max(c.rr+2,Math.min(Ht-c.rr-2,c.py))});
   return C.map(({ar,l,a,px,py,rr})=>{const cx=px.toFixed(1),cy=py.toFixed(1);
   return `<g class="pin${selA===ar?" on":""}" data-a="${esc(ar)}" tabindex="0" role="button" aria-label="${esc(ar)}: ${l.length} nơi lưu trú"><circle class="c" cx="${cx}" cy="${cy}" r="${rr}" fill="${RC[a[1]][0]}" stroke="${selA===ar?"#e8643f":"#fff"}" stroke-width="${selA===ar?3.5:2}"/><text x="${cx}" y="${cy}" dy=".35em" text-anchor="middle" font-size="${sm?10:12}" font-weight="700" fill="#fff">${l.length}</text></g>`}).join("")})();
 S.querySelectorAll(".pin").forEach(p=>{const go=()=>pickA(p.dataset.a);p.addEventListener("click",go);p.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})})}
function pickA(ar){st.sel=null;const l=cur.filter(h=>h.area===ar).sort((a,b)=>a.hot-b.hot||b.s-a.s);const a=A.find(z=>z[0]===ar);
 $("#sel").innerHTML=`<p class="small" style="margin:0">${esc(REG[a[1]])}</p><h3 style="font-size:24px;font-family:'Playfair Display',serif">${esc(ar)}</h3><p style="margin:0">${l.length} nơi lưu trú phù hợp bộ lọc hiện tại.</p>
 <div style="display:grid;gap:6px;max-height:260px;overflow:auto">${l.map(h=>`<button class="chip" style="text-align:left;border-radius:12px" data-o="${h.id}">${esc(h.n)}${h.s?` · ${h.s}★`:""}</button>`).join("")}</div>
 <button class="btn" type="button" id="toList">Lọc danh sách theo khu này</button><a class="btn ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("khách sạn "+ar+" Vĩnh Long")}">Xem khu này trên Google Maps</a>`;
 bind($("#sel"));$("#toList").addEventListener("click",()=>{st.r="all";st.area=ar;chips($("#fReg"),[["all","Tất cả"],...Object.entries(REG)],"r");areas();st.lim=24;render();document.getElementById("ketqua").scrollIntoView()});
 st.area_hl=ar;draw()}
const ro=new ResizeObserver(()=>draw());ro.observe(S);
$("#sights").innerHTML=SIGHTS.map(([n,la,lo,d,q],i)=>`<a class="sight" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}"><svg viewBox="0 0 300 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="90" fill="${["#0b3a33","#3f7d2c","#9a6a2c"][i%3]}"/><circle cx="${50+i*25}" cy="38" r="16" fill="#e8643f"/><path d="M0 70 q50 -14 100 0 t100 0 t100 0 V90 H0z" fill="#c9a24a" opacity=".55"/></svg><div><h3>${esc(n)}</h3><p class="small" style="margin:4px 0 6px">${esc(d)}</p><span style="font-weight:600;color:var(--gold2)">Mở bản đồ →</span></div></a>`).join("");
function toast(m){const t=$("#toast");t.textContent=m;t.style.display="block";t.classList.remove("show");void t.offsetWidth;t.classList.add("show");clearTimeout(toast.k);toast.k=setTimeout(()=>t.style.display="none",2200)}
$("#cform").addEventListener("submit",async e=>{e.preventDefault();const msg=`Họ tên: ${$("#cn").value}\nLiên hệ: ${$("#ce").value}\nChủ đề: ${$("#ct").value}\nLời nhắn: ${$("#cm").value}`;
 try{await navigator.clipboard.writeText(msg);$("#cres").textContent="Đã sao chép nội dung. Bạn có thể dán vào Zalo, email hoặc tin nhắn gửi cho đơn vị phụ trách."}catch(err){$("#cres").textContent="Không sao chép tự động được. Nội dung của bạn:\n"+msg;$("#cres").style.whiteSpace="pre-wrap"}});

// hiệu ứng cuộn: hiện dần, menu, tiến độ, nút về đầu trang
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll("#bando h2,#bando .lead,.mapw>*,#thamquan h2,#thamquan .lead,.sight,#kinhnghiem h2,#kinhnghiem .lead,.tgrid>div,.food,#lienhe h2,.contact>*,footer .fgrid>div").forEach((el,i)=>{el.classList.add("rv");el.style.transitionDelay=(i%4)*80+"ms";io.observe(el)});
const secs=["ketqua","bando","thamquan","kinhnghiem","lienhe"].map(id=>document.getElementById(id));
const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
 $("#prog").style.transform=`scaleX(${h>0?y/h:0})`;$("#nav").classList.toggle("scrolled",y>40);$("#toTop").classList.toggle("show",y>700);
 let cur="top";secs.forEach(s=>{if(s&&s.getBoundingClientRect().top<120)cur=s.id});
 document.querySelectorAll("nav a.l").forEach(a=>a.classList.toggle("act",a.getAttribute("href")==="#"+cur))};
addEventListener("scroll",onScroll,{passive:true});onScroll();
$("#toTop").addEventListener("click",()=>scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}));
// đếm số liệu ở đầu trang
document.querySelectorAll(".stats b").forEach(b=>{const end=+b.textContent;if(!end||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const t0=performance.now()+500;
 const step=t=>{const k=Math.min(1,Math.max(0,(t-t0)/1400));b.textContent=Math.round(end*(1-(1-k)**3));if(k<1)requestAnimationFrame(step)};b.textContent="0";requestAnimationFrame(step)});
render();
}