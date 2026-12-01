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
// Ảnh thật từ Wikimedia Commons (giấy phép Creative Commons). Muốn dùng ảnh riêng: chép ảnh vào thư mục images/ rồi ghi "images/ten-anh.jpg" vào trường f.
const PH={
 my1:{f:"Cầu_Mỹ_Thuận_(6297673871).jpg",t:"Cầu Mỹ Thuận bắc qua sông Tiền",a:"Quang Vũ Trương"},
 my2:{f:"My_Thuan_Bridge_2.jpg",t:"Cầu Mỹ Thuận, cửa ngõ Vĩnh Long",a:"Wikimedia Commons"},
 canal:{f:"Bridge_crossing_canal,_Vietnam.jpg",t:"Cầu qua kênh ở Vĩnh Long",a:"Wikimedia Commons"},
 market:{f:"IMG_3780_market-top-view.jpg",t:"Chợ Vĩnh Long nhìn từ trên cao",a:"Wikimedia Commons"},
 caimon:{f:"CaiMonVillage.jpg",t:"Làng quê Cái Mơn, Bến Tre",a:"Doron · CC BY-SA 3.0"},
 river:{f:"Mekong_Delta_river_-a.jpg",t:"Sông nước đồng bằng sông Cửu Long",a:"Teijo Hakala · CC BY-SA"},
 baom:{f:"Ao_Bà_Om.jpg",t:"Ao Bà Om, Trà Vinh",a:"Wikimedia Commons"},
 anbinh:{f:"An_Bình,_tp._Vĩnh_Long,_Vĩnh_Long,_Vietnam_-_panoramio.jpg",t:"Cù lao An Bình, Vĩnh Long",a:"trungydang · CC BY 3.0"},
 vtm:{f:"Văn_Thánh_Miếu_Vĩnh_Long.jpg",t:"Văn Thánh Miếu Vĩnh Long",a:"Wikimedia Commons"},
 brick:{f:"Brick_making_village_in_Mang_Thit,_Vinh_Long,_Vietnam.jpg",t:"Làng gạch gốm Mang Thít",a:"Trantuonglam"},
 conphung:{f:"Tàu_du_lịch_cặp_bến_cồn_Phụng.jpg",t:"Tàu du lịch cặp bến Cồn Phụng",a:"Bùi Thụy Đào Nguyên"},
 ndc:{f:"Đền_thờ_Nguyễn_Đình_Chiểu.jpg",t:"Đền thờ Nguyễn Đình Chiểu, Ba Tri",a:"Wikimedia Commons"},
 tienchau:{f:"CHUA_TIEN_CHAU.JPG",t:"Chùa Tiên Châu, cù lao An Bình",a:"Milei.vencel"},
 badong:{f:"Biển_Ba_Động,_Trà_Vinh.jpg",t:"Biển Ba Động, Trà Vinh",a:"Baoothersks · CC BY"}
};
const psrc=(k,w)=>{const f=PH[k].f;return /^(images\/|https?:)/.test(f)?f:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(f)+"?width="+w};
const plink=k=>/^(images\/|https?:)/.test(PH[k].f)?PH[k].f:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(PH[k].f);
const pimg=(k,w,alt)=>`<img src="${psrc(k,w)}" alt="${esc(alt||PH[k].t)}" loading="lazy" decoding="async" onerror="this.parentNode.classList.add('noimg');this.remove()">`;
const POOL={vl:["my1","canal","market","anbinh","vtm","my2"],bt:["caimon","conphung","river"],tv:["baom","river"]};
const REG={vl:"Vĩnh Long",bt:"Bến Tre (cũ)",tv:"Trà Vinh (cũ)"};
const RC={vl:["#1f6f5f","#2f9e85"],bt:["#3f7d2c","#7dbb4a"],tv:["#9a6a2c","#e0a85a"]};
const TY={ks:"Khách sạn",rs:"Resort",hs:"Homestay",nn:"Nhà nghỉ"};
const AM={pool:"Hồ bơi",spa:"Spa",gym:"Phòng gym",bf:"Ăn sáng",river:"View sông",park:"Đậu xe",rest:"Nhà hàng"};
const PR=[["all","Tất cả"],["lo","Dưới 500.000đ"],["mid","500.000 – 1 triệu"],["hi","Trên 1 triệu"]];
const ST=[["all","Tất cả"],["4","4 sao"],["3","3 sao"],["2","2 sao"],["1","1 sao"]];
const SIGHTS=[["Cầu Mỹ Thuận",10.274,105.911,"Biểu tượng nối đôi bờ sông Tiền","Cầu Mỹ Thuận","my1"],["Cù lao An Bình",10.268,105.99,"Vườn trái cây, homestay, đi ghe","Cù lao An Bình Vĩnh Long","anbinh"],["Văn Thánh Miếu",10.238,105.983,"Di tích cổ giữa thành phố","Văn Thánh Miếu Vĩnh Long","vtm"],["Chùa Tiên Châu",10.262,105.978,"Ngôi chùa cổ trên cù lao","Chùa Tiên Châu Vĩnh Long","tienchau"],["Chợ Vĩnh Long",10.256,105.973,"Chợ ven sông nhộn nhịp","Chợ Vĩnh Long","market"],["Lò gạch Mang Thít",10.19,106.09,"Vương quốc gạch gốm đỏ","Làng gốm Mang Thít","brick"],["Cồn Phụng",10.33,106.34,"Cồn dừa, đờn ca tài tử","Cồn Phụng Bến Tre","conphung"],["Làng quê Cái Mơn",10.255,106.15,"Xứ hoa kiểng, vườn dừa Chợ Lách","Cái Mơn Chợ Lách","caimon"],["Khu lưu niệm Nguyễn Đình Chiểu",10.04,106.6,"Di tích ở Ba Tri","Khu lưu niệm Nguyễn Đình Chiểu Ba Tri","ndc"],["Ao Bà Om",9.914,106.312,"Ao cổ thụ, chùa Âng kề bên","Ao Bà Om Trà Vinh","baom"],["Biển Ba Động",9.66,106.57,"Bãi biển hoang sơ","Biển Ba Động Trà Vinh","badong"]];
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
// ===================== TRẠNG THÁI =====================
let fav=new Set();try{fav=new Set(JSON.parse(localStorage.getItem("vlFav2")||"[]"))}catch(e){}
const saveFav=()=>{try{localStorage.setItem("vlFav2",JSON.stringify([...fav]))}catch(e){};$("#favCount").textContent=fav.size};
let trips=[];try{trips=JSON.parse(localStorage.getItem("vlTrips")||"[]")}catch(e){}
const saveTrips=()=>{try{localStorage.setItem("vlTrips",JSON.stringify(trips))}catch(e){};$("#tripCount").textContent=trips.length};
const st={q:"",r:"all",area:"all",t:"all",s:"all",pr:"all",am:new Set(),fav:false,sort:"hot",lim:24};
$("#stN").textContent=H.length;$("#stA").textContent=A.length;$("#stX").textContent=Object.keys(X).length;
$("#favCount").textContent=fav.size;$("#tripCount").textContent=trips.length;

// ===================== NGÀY =====================
const iso=d=>{const z=n=>String(n).padStart(2,"0");return d.getFullYear()+"-"+z(d.getMonth()+1)+"-"+z(d.getDate())};
const pd=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const fmt=s=>{const d=pd(s);return ["CN","T2","T3","T4","T5","T6","T7"][d.getDay()]+", "+String(d.getDate()).padStart(2,"0")+"/"+String(d.getMonth()+1).padStart(2,"0")+"/"+d.getFullYear()};
const today=iso(new Date());const t0=new Date();t0.setDate(t0.getDate()+7);const t1=new Date(t0);t1.setDate(t1.getDate()+1);
$("#d1").value=iso(t0);$("#d2").value=iso(t1);$("#d1").min=today;$("#d2").min=iso(t0);
$("#d1").addEventListener("change",()=>{$("#d2").min=$("#d1").value;if($("#d2").value<=$("#d1").value){const d=pd($("#d1").value);d.setDate(d.getDate()+1);$("#d2").value=iso(d)}render()});
$("#d2").addEventListener("change",render);$("#gs").addEventListener("change",render);
const nightsOf=(a,b)=>Math.max(1,Math.round((pd(b)-pd(a))/864e5)||1);
const nights=()=>nightsOf($("#d1").value,$("#d2").value);
$("#pickDate").addEventListener("click",()=>{document.getElementById("ketqua").scrollIntoView();setTimeout(()=>{$("#d1").focus();try{$("#d1").showPicker()}catch(e){}},500)});

// ===================== BỘ LỌC =====================
const opts=(el,arr,val)=>{el.innerHTML=arr.map(([k,v])=>`<option value="${esc(k)}">${esc(v)}</option>`).join("");el.value=val};
const chips=(el,arr,key,multi)=>{el.innerHTML=arr.map(([k,v])=>`<button class="chip" type="button" data-v="${k}" aria-pressed="${multi?st[key].has(k):st[key]===k}">${esc(v)}</button>`).join("");
 el.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{if(multi){st[key].has(b.dataset.v)?st[key].delete(b.dataset.v):st[key].add(b.dataset.v);b.setAttribute("aria-pressed",st[key].has(b.dataset.v))}else{st[key]=b.dataset.v;el.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b))}st.lim=24;render()}))};
function areas(){const l=A.filter(a=>st.r==="all"||a[1]===st.r);opts($("#fArea"),[["all",`Tất cả (${l.length})`],...l.map(a=>[a[0],`${a[0]} (${a[4].length})`])],st.area)}
function syncFilters(){opts($("#fReg"),[["all","Tất cả vùng"],...Object.entries(REG)],st.r);areas();opts($("#fType"),[["all","Tất cả loại"],...Object.entries(TY)],st.t);opts($("#fStar"),ST.map(([k,v])=>[k,k==="all"?"Tất cả hạng":v]),st.s);
 chips($("#fPrice"),PR,"pr");chips($("#fAm"),Object.entries(AM),"am",true);$("#favOnly").setAttribute("aria-pressed",st.fav);$("#q").value=st.q}
syncFilters();
$("#fReg").addEventListener("change",e=>{st.r=e.target.value;st.area="all";areas();st.lim=24;render()});
$("#fArea").addEventListener("change",e=>{st.area=e.target.value;st.lim=24;render()});
$("#fType").addEventListener("change",e=>{st.t=e.target.value;st.lim=24;render()});
$("#fStar").addEventListener("change",e=>{st.s=e.target.value;st.lim=24;render()});
$("#favOnly").addEventListener("click",e=>{st.fav=!st.fav;e.currentTarget.setAttribute("aria-pressed",st.fav);st.lim=24;render()});
$("#favNav").addEventListener("click",()=>{st.fav=true;$("#favOnly").setAttribute("aria-pressed",true);st.lim=24;render();document.getElementById("ketqua").scrollIntoView()});
$("#sort").addEventListener("change",e=>{st.sort=e.target.value;render()});
$("#q").addEventListener("input",e=>{st.q=e.target.value;st.lim=24;render()});
$("#sform").addEventListener("submit",e=>{e.preventDefault();render();$("#list").scrollIntoView({block:"start"})});
$("#moreBtn").addEventListener("click",()=>{st.lim+=24;render()});
$("#reset").addEventListener("click",()=>{Object.assign(st,{q:"",r:"all",area:"all",t:"all",s:"all",pr:"all",fav:false,lim:24});st.am.clear();syncFilters();render()});

// ===================== THẺ KHÁCH SẠN =====================
const IC={star:'<svg class="ic" viewBox="0 0 24 24"><path d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.9 6.4 20l1.3-6.2L3 9.5l6.3-.7z"/></svg>',
 pin:'<svg class="ic" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
 home:'<svg class="ic" viewBox="0 0 24 24"><path d="M3 21V9l9-6 9 6v12"/><path d="M9 21v-6h6v6"/></svg>',
 phone:'<svg class="ic" viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
 users:'<svg class="ic" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/></svg>',
 cal:'<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
 moon:'<svg class="ic" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
 mail:'<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'};
const AMI={pool:'<svg class="ic" viewBox="0 0 24 24"><path d="M2 18c2.5-1.5 4.5-1.5 7 0s4.5 1.5 7 0 4.5-1.5 6 0M8 15V5a2 2 0 0 1 4 0M16 15V5a2 2 0 0 0-4 0M8 9h8"/></svg>',
 spa:'<svg class="ic" viewBox="0 0 24 24"><path d="M12 21c-5 0-9-3-9-8 3 0 6 1.5 9 5 3-3.5 6-5 9-5 0 5-4 8-9 8zM12 18c-2-3-2-7 0-12 2 5 2 9 0 12z"/></svg>',
 gym:'<svg class="ic" viewBox="0 0 24 24"><path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/></svg>',
 bf:'<svg class="ic" viewBox="0 0 24 24"><path d="M4 10h13v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/></svg>',
 river:'<svg class="ic" viewBox="0 0 24 24"><path d="M2 8c2.5-1.5 4.5-1.5 7 0s4.5 1.5 7 0 4.5-1.5 6 0M2 13c2.5-1.5 4.5-1.5 7 0s4.5 1.5 7 0 4.5-1.5 6 0M2 18c2.5-1.5 4.5-1.5 7 0s4.5 1.5 7 0 4.5-1.5 6 0"/></svg>',
 park:'<svg class="ic" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M10 17V8h3.5a2.5 2.5 0 0 1 0 5H10"/></svg>',
 rest:'<svg class="ic" viewBox="0 0 24 24"><path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 21V3c-2.5 1.5-3.5 4-3.5 7.5H17"/></svg>'};
const art=(h,big)=>{const [a,b]=RC[h.r];const id="g"+h.id+(big?"b":"");
 return `<svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#151517"/><stop offset="1" stop-color="${a}"/></linearGradient></defs><rect width="320" height="190" fill="url(#${id})"/><circle cx="${60+(h.id*37)%160}" cy="60" r="22" fill="#f2bfa6" opacity=".85"/><rect x="200" y="60" width="56" height="130" rx="3" fill="#ffffff14"/><rect x="262" y="90" width="40" height="100" rx="3" fill="#ffffff1c"/><path d="M0 176 q40 -10 80 0 t80 0 t80 0 t80 0 V190 H0z" fill="${b}" opacity=".45"/></svg>`};
const cardPhoto=h=>{const k=h.img||POOL[h.r][h.id%POOL[h.r].length];return pimg(k,640,h.n)+`<span class="pc">${h.img?"Ảnh nơi lưu trú":"Ảnh khu vực"}</span>`};
const rateNum=h=>h.rt?h.rt.split(" ·")[0]:"";
function filtered(){const q=norm(st.q.trim());
 let r=H.filter(h=>(st.r==="all"||h.r===st.r)&&(st.area==="all"||h.area===st.area)&&(st.t==="all"||h.t===st.t)&&(st.s==="all"||h.s===+st.s)
  &&(st.pr==="all"||(h.p&&(st.pr==="lo"?h.p<500000:st.pr==="mid"?h.p>=500000&&h.p<=1000000:h.p>1000000)))
  &&[...st.am].every(a=>h.am.includes(a))&&(!st.fav||fav.has(h.id))
  &&(!q||norm([h.n,h.ad,h.area,REG[h.r],TY[h.t],h.d,h.am.map(a=>AM[a]).join(" ")].join(" ")).includes(q)));
 const P=h=>h.p||(st.sort==="pa"?1e12:-1);
 r.sort(st.sort==="pa"?(a,b)=>P(a)-P(b):st.sort==="pd"?(a,b)=>P(b)-P(a):st.sort==="nm"?(a,b)=>a.n.localeCompare(b.n,"vi"):st.sort==="star"?(a,b)=>b.s-a.s||a.hot-b.hot:(a,b)=>a.hot-b.hot||b.s-a.s||a.id-b.id);return r}
function card(h,i){const featured=X[h.n]&&h.hot===1;
 return `<article class="card" style="--i:${i%24}" data-o="${h.id}" tabindex="0" aria-label="${esc(h.n)}">
 <div class="ph">${art(h)}${cardPhoto(h)}<div class="tl"><span class="bd">${esc(TY[h.t])}</span>${featured?'<span class="bd red">Nổi bật</span>':""}</div><div class="tr">${h.p?'<span class="bd green">Có giá</span>':'<span class="bd">Liên hệ</span>'}</div>
 <button class="fav" type="button" data-f="${h.id}" aria-label="Lưu ${esc(h.n)}" aria-pressed="${fav.has(h.id)}">${fav.has(h.id)?"♥":"♡"}</button></div>
 <div class="cb"><h3>${esc(h.n)}</h3><div class="addr">${esc(h.ad)}</div>
 <div class="meta2"><span>${IC.star}${h.s?h.s+" sao":"Chưa xếp hạng"}</span><span>${IC.pin}${esc(h.area.replace(/^(Phường|Xã) /,""))}</span><span>${IC.home}${esc(REG[h.r].replace(" (cũ)",""))}</span></div>
 ${h.am.length?`<div class="amv"><b>Tiện ích</b>${h.am.slice(0,4).map(a=>`<span>${AMI[a]}${AM[a]}</span>`).join("")}</div>`:""}
 <div class="cf"><div class="pr${h.p?"":" na"}">${h.p?`<b>${h.p.toLocaleString("vi-VN")}đ</b><span> / đêm</span>`:"<b>Liên hệ để biết giá</b>"}</div><div class="rt">${h.rt?`<i>★</i>${esc(rateNum(h))}`:h.tel?"Có SĐT":""}</div></div></div></article>`}
function render(){const r=filtered();
 $("#cnt").innerHTML=`Đang hiển thị <b>${Math.min(r.length,st.lim)}</b> / <b>${r.length}</b> nơi lưu trú`+(st.q?` khớp “${esc(st.q)}”`:"")+` · ${nights()} đêm, ${esc($("#gs").value)}`;
 $("#list").innerHTML=r.length?r.slice(0,st.lim).map(card).join(""):`<div class="empty"><h3 style="color:var(--ink)">Chưa tìm thấy nơi phù hợp</h3><p>Thử bỏ bớt bộ lọc, hoặc tìm trên <a style="color:var(--peach)" target="_blank" rel="noopener" href="https://www.google.com/travel/search?q=${encodeURIComponent((st.q||"khách sạn")+" Vĩnh Long")}">Google Hotels</a>.</p></div>`;
 $("#moreBtn").style.display=r.length>st.lim?"":"none";$("#moreBtn").textContent=`Xem thêm (${Math.max(0,r.length-st.lim)} nơi)`;
 bind($("#list"));draw(r)}
function bind(root){root.querySelectorAll("[data-f]").forEach(b=>b.addEventListener("click",e=>{e.stopPropagation();const i=+b.dataset.f;fav.has(i)?fav.delete(i):fav.add(i);saveFav();toast(fav.has(i)?"Đã lưu vào danh sách yêu thích":"Đã bỏ khỏi danh sách");render()}));
 root.querySelectorAll("[data-o]").forEach(b=>{b.addEventListener("click",e=>{if(e.target.closest("a,[data-f]"))return;openD(+b.dataset.o)});if(b.tagName==="ARTICLE")b.addEventListener("keydown",e=>{if(e.key==="Enter")openD(+b.dataset.o)})})}

// ===================== TRANG CHI TIẾT + ĐẶT PHÒNG =====================
const km=(a,b,c,d)=>{const R=6371,r=x=>x*Math.PI/180;const h=Math.sin(r(c-a)/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(r(d-b)/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
let lastF=null;const bk={};
function openPage(id){lastF=lastF||document.activeElement;document.querySelectorAll(".page").forEach(p=>p.classList.toggle("open",p.id===id));document.body.classList.add("lock");$("#"+id).scrollTop=0}
function closePages(){document.querySelectorAll(".page").forEach(p=>p.classList.remove("open"));document.body.classList.remove("lock");if(lastF){lastF.focus&&lastF.focus();lastF=null}}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.querySelector(".page.open"))closePages()});
function calHTML(){const m=bk.m,y=m.getFullYear(),mo=m.getMonth(),first=new Date(y,mo,1).getDay(),days=new Date(y,mo+1,0).getDate();
 let c="";for(let i=0;i<first;i++)c+="<span></span>";
 for(let d=1;d<=days;d++){const s=iso(new Date(y,mo,d));const cls=s===bk.d1?"s":s===bk.d2?"e":(bk.d1&&bk.d2&&s>bk.d1&&s<bk.d2)?"in":"";c+=`<button type="button" class="dd ${cls}" data-d="${s}" ${s<today?"disabled":""}>${d}</button>`}
 return `<div class="th"><button type="button" data-m="-1" aria-label="Tháng trước">‹</button><span>Tháng ${mo+1}, ${y}</span><button type="button" data-m="1" aria-label="Tháng sau">›</button></div><div class="gr">${["CN","T2","T3","T4","T5","T6","T7"].map(w=>`<span class="wd">${w}</span>`).join("")}${c}</div>`}
function bookUI(h){const n=nightsOf(bk.d1,bk.d2||bk.d1);
 $("#dpk").innerHTML=`<button type="button" class="dbtn ${bk.pick==="d1"?"on":""}" data-p="d1">${IC.cal}<span><small>Nhận phòng</small>${bk.d1?fmt(bk.d1):"Chọn ngày"}</span></button><button type="button" class="dbtn ${bk.pick==="d2"?"on":""}" data-p="d2">${IC.cal}<span><small>Trả phòng</small>${bk.d2?fmt(bk.d2):"Chọn ngày"}</span></button>`;
 $("#tcal").innerHTML=calHTML();
 $("#bsum").innerHTML=`<div><span>Số đêm</span><span>${bk.d2?n:"–"}</span></div><div><span>Giá tham khảo</span><span>${h.p?h.p.toLocaleString("vi-VN")+"đ / đêm":"Liên hệ"}</span></div><div class="t"><span>Tạm tính</span><span>${h.p&&bk.d2?(h.p*n).toLocaleString("vi-VN")+"đ":"Liên hệ khách sạn"}</span></div>`;
 $("#dpk").querySelectorAll("[data-p]").forEach(b=>b.addEventListener("click",()=>{bk.pick=b.dataset.p;bookUI(h)}));
 $("#tcal").querySelectorAll("[data-m]").forEach(b=>b.addEventListener("click",()=>{bk.m=new Date(bk.m.getFullYear(),bk.m.getMonth()+ +b.dataset.m,1);bookUI(h)}));
 $("#tcal").querySelectorAll("[data-d]").forEach(b=>b.addEventListener("click",()=>{const s=b.dataset.d;
  if(bk.pick==="d1"||!bk.d1||s<=bk.d1){bk.d1=s;if(bk.d2&&bk.d2<=s)bk.d2="";bk.pick="d2"}else{bk.d2=s;bk.pick="d1"}bookUI(h)}))}
function openD(i){const h=H[i];
 Object.assign(bk,{d1:$("#d1").value,d2:$("#d2").value,pick:"d1",m:pd($("#d1").value)});bk.m.setDate(1);
 const near=SIGHTS.map(s=>[s,km(h.lat,h.lng,s[1],s[2])]).sort((a,b)=>a[1]-b[1]).slice(0,4);
 const same=H.filter(x=>x.area===h.area&&x.id!==h.id).slice(0,6);
 $("#pDetail").innerHTML=`<div class="pin2"><button class="back" type="button" data-close>← Quay lại danh sách</button>
 <div class="dgrid"><div>
  <div class="dimg ph">${art(h,1)}${cardPhoto(h)}<div class="tl"><span class="bd">${esc(TY[h.t])}</span>${h.p?'<span class="bd green">Có giá tham khảo</span>':""}</div></div>
  <div class="dtitle"><div><h1>${esc(h.n)}</h1><div class="dbadges"><span class="bd">${esc(REG[h.r])}</span><span class="bd">${esc(h.area)}</span>${h.s?`<span class="bd amber">${"★".repeat(h.s)} ${h.s} sao</span>`:""}</div></div>
   <div class="dprice">${h.p?`<b>${h.p.toLocaleString("vi-VN")}đ</b><span>mỗi đêm (tham khảo)</span>`:`<b style="font-size:18px">Liên hệ</b><span>để biết giá</span>`}</div></div>
  <p class="ddesc">${esc(h.d||`${TY[h.t]} tại ${h.area}, có trong danh bạ lưu trú của tỉnh Vĩnh Long. Gọi trực tiếp để hỏi loại phòng, giá và tiện ích.`)}</p>
  <div class="box"><h4>Thông tin nơi lưu trú</h4><div class="feats">
   <div class="feat">${IC.star}<div><b>${h.s?h.s+" sao":"Chưa xếp hạng"}</b><span>Hạng sao</span></div></div>
   <div class="feat">${IC.home}<div><b>${esc(TY[h.t])}</b><span>Loại hình</span></div></div>
   <div class="feat">${IC.pin}<div><b>${esc(h.area.replace(/^(Phường|Xã) /,""))}</b><span>${esc(REG[h.r])}</span></div></div>
   <div class="feat">${IC.users}<div><b>${h.rt?esc(rateNum(h)):"Chưa có"}</b><span>${h.rt?esc(h.rt.split("· ")[1]||"Đánh giá"):"Điểm đánh giá"}</span></div></div></div></div>
  ${h.am.length||h.rm.length?`<div class="box"><h4>Tiện ích và loại phòng</h4>${h.am.length?`<div class="amv" style="font-size:13.5px;gap:10px 18px">${h.am.map(a=>`<span>${AMI[a]}${AM[a]}</span>`).join("")}</div>`:""}${h.rm.length?`<p class="small" style="margin:12px 0 0">Loại phòng: ${h.rm.map(esc).join(" · ")}</p>`:""}</div>`:""}
  <div class="box"><h4>Liên hệ và bản đồ</h4><dl class="kv"><dt>Địa chỉ</dt><dd>${esc(full(h))}</dd><dt>Điện thoại</dt><dd>${h.tel?h.tel.split(" · ").map(t=>`<a href="tel:${esc(t.replace(/\s/g,""))}">${esc(t)}</a>`).join(" · "):"Chưa có"}</dd><dt>Chính sách</dt><dd>Nhận phòng từ 14:00, trả trước 12:00 (thông thường). Mang CCCD hoặc hộ chiếu.</dd></dl>
   <div class="dacts"><a class="btn white sm" target="_blank" rel="noopener" href="${gmap(h)}">Xem trên Google Maps</a><a class="btn ghost sm" target="_blank" rel="noopener" href="${gdir(h)}">Chỉ đường</a><a class="btn peach sm" target="_blank" rel="noopener" href="${ghot(h)}">So sánh giá trên Google Hotels</a><button class="btn ghost sm" type="button" id="favD">${fav.has(h.id)?"♥ Đã lưu":"♡ Lưu nơi này"}</button></div></div>
  <div class="box near"><h4>Điểm tham quan gần</h4><ul>${near.map(([s,d])=>`<li><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s[4])}">${esc(s[0])}</a><span>≈ ${d<1?"<1":Math.round(d)} km</span></li>`).join("")}</ul><p class="small" style="margin:8px 0 0">Khoảng cách đường thẳng, ước tính theo xã/phường.</p></div>
  ${same.length?`<div class="box"><h4>Cùng khu vực</h4><div class="chips">${same.map(x=>`<button class="chip" type="button" data-o="${x.id}">${esc(x.n)}</button>`).join("")}</div></div>`:""}
  <p class="small">Nguồn: vinhlong.gov.vn${h.src?" · "+esc(h.src):""}. Thông tin có thể đã thay đổi, vui lòng gọi xác nhận.</p>
 </div>
 <aside><form class="book" id="bform" novalidate><h3>Tạo phiếu đặt phòng</h3><p>Chọn ngày, điền thông tin rồi gọi khách sạn để xác nhận.</p>
  <div class="dpick" id="dpk"></div><div class="tcal" id="tcal"></div>
  <label class="fld">Họ tên<input id="bn" autocomplete="name" placeholder="Nhập họ tên của bạn"></label>
  <label class="fld">Số điện thoại<input id="bp" type="tel" autocomplete="tel" placeholder="Nhập số điện thoại"></label>
  <label class="fld">Số khách<select id="bg"><option>1 người lớn</option><option selected>2 người lớn</option><option>2 người lớn, 1 trẻ em</option><option>2 người lớn, 2 trẻ em</option><option>4 người lớn</option><option>Đoàn trên 6 người</option></select></label>
  <label class="fld">Yêu cầu đặc biệt (không bắt buộc)<textarea id="bq" placeholder="Ví dụ: phòng tầng cao, giường đôi, đến muộn…"></textarea></label>
  <div class="sum" id="bsum"></div><p class="err" id="berr"></p>
  <button class="btn white" style="width:100%" type="submit">Tạo phiếu đặt phòng</button>
  <p class="small" style="margin:10px 0 0;text-align:center">Phiếu lưu trên trình duyệt của bạn, chưa gửi tới khách sạn.</p></form></aside>
 </div></div>`;
 openPage("pDetail");bookUI(h);
 $("#pDetail").querySelector("[data-close]").addEventListener("click",closePages);
 $("#favD").addEventListener("click",e=>{fav.has(h.id)?fav.delete(h.id):fav.add(h.id);saveFav();e.currentTarget.textContent=fav.has(h.id)?"♥ Đã lưu":"♡ Lưu nơi này";render()});
 $("#pDetail").querySelectorAll(".chips [data-o]").forEach(b=>b.addEventListener("click",()=>openD(+b.dataset.o)));
 $("#bform").addEventListener("submit",e=>{e.preventDefault();const name=$("#bn").value.trim(),phone=$("#bp").value.trim();
  const er=!bk.d1||!bk.d2?"Vui lòng chọn ngày nhận và ngày trả phòng trên lịch.":!name?"Vui lòng nhập họ tên.":!/^[0-9+\s().-]{8,}$/.test(phone)?"Số điện thoại chưa đúng.":"";
  $("#berr").textContent=er;if(er)return;
  const t={id:"VL"+String(Date.now()).slice(-6),hid:h.id,name,phone,guests:$("#bg").value,note:$("#bq").value.trim(),d1:bk.d1,d2:bk.d2,status:"pending",at:Date.now()};
  trips.unshift(t);saveTrips();showOK(t)})}
function showOK(t){const h=H[t.hid],n=nightsOf(t.d1,t.d2);
 $("#pDetail").innerHTML=`<div class="pin2"><button class="back" type="button" data-close>← Về trang chủ</button><div class="ok">
 <div class="okic">✓</div><h1>Đã tạo phiếu đặt phòng!</h1><p>Phiếu đã được lưu trên trình duyệt của bạn. Hãy gọi khách sạn để xác nhận phòng trống và giá trước khi đến.</p>
 <div class="box okcard"><h4>Chi tiết phiếu · Mã #${esc(t.id)}</h4><div class="okh"><div class="th2 ph">${art(h)}${pimg(h.img||POOL[h.r][h.id%POOL[h.r].length],200,h.n)}</div><div><b style="font-size:16px">${esc(h.n)}</b><div class="small">${esc(full(h))}</div></div></div>
  <div class="g2"><span>${IC.cal}Nhận phòng: ${fmt(t.d1)}</span><span>${IC.cal}Trả phòng: ${fmt(t.d2)}</span><span>${IC.users}${esc(t.guests)}</span><span>${IC.moon}${n} đêm</span></div></div>
 <div class="box okcard"><h4>Thông tin khách</h4><div class="g2"><span>${IC.users}${esc(t.name)}</span><span>${IC.phone}${esc(t.phone)}</span>${t.note?`<span style="grid-column:1/-1">${IC.mail}${esc(t.note)}</span>`:""}<span><span class="bd amber">Chờ liên hệ</span></span></div></div>
 <div class="box okcard price2"><h4>Tạm tính</h4><div><span>${n} đêm × ${h.p?h.p.toLocaleString("vi-VN")+"đ":"liên hệ"}</span><span>${h.p?(h.p*n).toLocaleString("vi-VN")+"đ":"–"}</span></div><div class="t"><span>Tổng tạm tính</span><span>${h.p?(h.p*n).toLocaleString("vi-VN")+"đ":"Liên hệ khách sạn"}</span></div><p class="small" style="margin:8px 0 0">Giá tham khảo từ các trang du lịch, giá thực tế do khách sạn báo.</p></div>
 <div class="okacts">${h.tel?`<a class="btn peach" href="tel:${esc(h.tel.split(" · ")[0].replace(/\s/g,""))}">${IC.phone}Gọi ${esc(h.tel.split(" · ")[0])}</a>`:""}<button class="btn white" type="button" id="cpy">Sao chép phiếu</button><button class="btn ghost" type="button" id="toTrips">Xem phiếu của tôi</button></div>
 </div></div>`;
 $("#pDetail").scrollTop=0;$("#pDetail").querySelector("[data-close]").addEventListener("click",closePages);
 $("#toTrips").addEventListener("click",openTrips);
 $("#cpy").addEventListener("click",async()=>{const msg=`PHIẾU ĐẶT PHÒNG #${t.id}\nNơi lưu trú: ${h.n}\nĐịa chỉ: ${full(h)}\nNhận phòng: ${fmt(t.d1)}\nTrả phòng: ${fmt(t.d2)} (${n} đêm)\nKhách: ${t.guests}\nHọ tên: ${t.name}\nĐiện thoại: ${t.phone}${t.note?"\nYêu cầu: "+t.note:""}`;
  try{await navigator.clipboard.writeText(msg);toast("Đã sao chép phiếu")}catch(e){toast("Không sao chép được, hãy chụp màn hình phiếu")}})}

// ===================== PHIẾU CỦA TÔI =====================
let tf="all";
function openTrips(){renderTrips();openPage("pTrips")}
function renderTrips(){const cnt=s=>trips.filter(t=>s==="all"||t.status===s).length;
 const total=trips.reduce((s,t)=>{const h=H[t.hid];return s+(h&&h.p?h.p*nightsOf(t.d1,t.d2):0)},0);
 const l=trips.filter(t=>tf==="all"||t.status===tf);
 $("#pTrips").innerHTML=`<div class="pin2"><button class="back" type="button" data-close>← Về trang chủ</button>
 <div class="trh"><div><h1>Phiếu đặt phòng của tôi</h1><p>Quản lý các phiếu bạn đã tạo. Dữ liệu chỉ lưu trên trình duyệt này.</p></div><button class="btn white" type="button" data-new>+ Tìm thêm nơi ở</button></div>
 <div class="tabs">${[["all","Tất cả"],["pending","Chờ liên hệ"],["ok","Đã xác nhận"]].map(([k,v])=>`<button type="button" data-tf="${k}" aria-pressed="${tf===k}">${v} (${cnt(k)})</button>`).join("")}</div>
 <div class="tst"><div><i style="background:#ffffff12">▦</i><div><small>Tổng phiếu</small><b>${trips.length}</b></div></div><div><i style="background:#f59e0b22;color:#fbbf24">◷</i><div><small>Chờ liên hệ</small><b style="color:#fbbf24">${cnt("pending")}</b></div></div><div><i style="background:#22c55e22;color:#22c55e">✓</i><div><small>Đã xác nhận</small><b style="color:#22c55e">${cnt("ok")}</b></div></div><div><i style="background:#f2bfa622;color:var(--peach)">₫</i><div><small>Tổng tạm tính</small><b>${total?total.toLocaleString("vi-VN")+"đ":"–"}</b></div></div></div>
 <div class="tl2">${l.length?l.map(t=>{const h=H[t.hid],n=nightsOf(t.d1,t.d2);return `<div class="tcard"><div class="tct"><div><h3>${esc(h.n)} ${t.status==="ok"?'<span class="bd green">Đã xác nhận</span>':'<span class="bd amber">Chờ liên hệ</span>'}</h3><div class="ref">${IC.pin.replace("<svg",'<svg class="ic" style="width:13px;height:13px;vertical-align:-2px"')} ${esc(h.area)} · Mã phiếu #${esc(t.id)}</div></div><div class="amt"><b>${h.p?(h.p*n).toLocaleString("vi-VN")+"đ":"Liên hệ"}</b><span>${n} đêm</span></div></div>
  <div class="tg"><div><small>Nhận phòng</small>${fmt(t.d1)}</div><div><small>Trả phòng</small>${fmt(t.d2)}</div><div><small>Khách</small>${esc(t.guests)}</div><div><small>Liên hệ</small>${esc(t.name)} · ${esc(t.phone)}</div></div>
  <div class="tfa"><button class="btn ghost sm" type="button" data-view="${h.id}">Xem nơi lưu trú</button><div>${h.tel?`<a class="btn ghost sm" href="tel:${esc(h.tel.split(" · ")[0].replace(/\s/g,""))}">${esc(h.tel.split(" · ")[0])}</a>`:""}<button class="btn ${t.status==="ok"?"ghost":"green"} sm" type="button" data-st="${t.id}">${t.status==="ok"?"Chuyển về chờ":"Đánh dấu đã xác nhận"}</button><button class="btn red sm" type="button" data-del="${t.id}">Hủy phiếu</button></div></div></div>`}).join(""):`<div class="empty"><h3 style="color:var(--ink)">Chưa có phiếu nào</h3><p>Mở một khách sạn, chọn ngày trên lịch và bấm “Tạo phiếu đặt phòng”.</p></div>`}</div></div>`;
 const P=$("#pTrips");P.querySelector("[data-close]").addEventListener("click",closePages);
 P.querySelector("[data-new]").addEventListener("click",()=>{closePages();document.getElementById("ketqua").scrollIntoView()});
 P.querySelectorAll("[data-tf]").forEach(b=>b.addEventListener("click",()=>{tf=b.dataset.tf;renderTrips()}));
 P.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>openD(+b.dataset.view)));
 P.querySelectorAll("[data-st]").forEach(b=>b.addEventListener("click",()=>{const t=trips.find(x=>x.id===b.dataset.st);t.status=t.status==="ok"?"pending":"ok";saveTrips();renderTrips();toast(t.status==="ok"?"Đã đánh dấu xác nhận":"Đã chuyển về chờ liên hệ")}));
 P.querySelectorAll("[data-del]").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.sure){trips=trips.filter(x=>x.id!==b.dataset.del);saveTrips();renderTrips();toast("Đã hủy phiếu")}else{b.dataset.sure=1;b.textContent="Bấm lần nữa để hủy";setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent="Hủy phiếu"}},3000)}}))}
$("#tripsBtn").addEventListener("click",openTrips);

// ===================== BẢN ĐỒ =====================
const S=$("#map");let cur=H;
function draw(r){if(r)cur=r;const W=S.clientWidth,Ht=S.clientHeight;if(!W)return;
 const L0=105.75,L1=106.88,B0=9.55,B1=10.4,x=g=>(g-L0)/(L1-L0)*W,y=l=>(B1-l)/(B1-B0)*Ht,sm=W<480;
 const P=pts=>pts.map(([a,b])=>x(a).toFixed(1)+" "+y(b).toFixed(1)).join(" L");
 const zone=(pts,c)=>`<path d="M${P(pts)}Z" fill="${c}" opacity=".13" stroke="${c}" stroke-opacity=".35"/>`;
 const river=(pts,w)=>`<path d="M${P(pts)}" fill="none" stroke="#c99a5a" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/>`;
 const lbl=(t,a,b)=>`<text x="${x(a)}" y="${y(b)}" font-size="${sm?12:15}" font-weight="700" fill="currentColor" text-anchor="middle" font-family="Poppins,sans-serif">${t}</text>`;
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
   return `<g class="pin${selA===ar?" on":""}" data-a="${esc(ar)}" tabindex="0" role="button" aria-label="${esc(ar)}: ${l.length} nơi lưu trú"><circle class="c" cx="${cx}" cy="${cy}" r="${rr}" fill="${RC[a[1]][1]}" stroke="${selA===ar?"#f2bfa6":"#0b0b0c"}" stroke-width="${selA===ar?3.5:2}"/><text x="${cx}" y="${cy}" dy=".35em" text-anchor="middle" font-size="${sm?10:12}" font-weight="700" fill="#0b0b0c">${l.length}</text></g>`}).join("")})();
 S.querySelectorAll(".pin").forEach(p=>{const go=()=>pickA(p.dataset.a);p.addEventListener("click",go);p.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})})}

function pickA(ar){const l=cur.filter(h=>h.area===ar).sort((a,b)=>a.hot-b.hot||b.s-a.s);const a=A.find(z=>z[0]===ar);
 $("#sel").innerHTML=`<p class="small" style="margin:0">${esc(REG[a[1]])}</p><h3 style="font-size:22px">${esc(ar)}</h3><p style="margin:0;color:var(--mut)">${l.length} nơi lưu trú phù hợp bộ lọc hiện tại.</p>
 <div class="sl">${l.map(h=>`<button class="chip" type="button" data-o="${h.id}">${esc(h.n)}${h.s?` · ${h.s}★`:""}</button>`).join("")}</div>
 <button class="btn peach" type="button" id="toList">Lọc danh sách theo khu này</button><a class="btn outline" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("khách sạn "+ar+" Vĩnh Long")}">Xem khu này trên Google Maps</a>`;
 bind($("#sel"));$("#toList").addEventListener("click",()=>{st.r="all";st.area=ar;syncFilters();st.lim=24;render();document.getElementById("ketqua").scrollIntoView()});
 st.area_hl=ar;draw()}
const ro=new ResizeObserver(()=>draw());ro.observe(S);

// ===================== THAM QUAN =====================
$("#sights").innerHTML=SIGHTS.map(([n,la,lo,d,q,k],i)=>`<a class="sight" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}"><div class="im"><svg viewBox="0 0 300 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="160" fill="#151517"/><circle cx="${50+i*25}" cy="56" r="20" fill="#f2bfa6" opacity=".8"/><path d="M0 128 q50 -16 100 0 t100 0 t100 0 V160 H0z" fill="${["#2f9e85","#7dbb4a","#e0a85a"][i%3]}" opacity=".45"/></svg>${k?pimg(k,640,n):""}</div><div><h3>${esc(n)}</h3><p class="small" style="margin:4px 0 8px">${esc(d)}</p><span class="go2">Mở bản đồ →</span></div></a>`).join("");

// ===================== LIÊN HỆ, THÔNG BÁO =====================
function toast(m){const t=$("#toast");t.textContent=m;t.style.display="block";t.classList.remove("show");void t.offsetWidth;t.classList.add("show");clearTimeout(toast.k);toast.k=setTimeout(()=>t.style.display="none",2200)}
$("#cform").addEventListener("submit",async e=>{e.preventDefault();const msg=`Họ tên: ${$("#cn").value}\nLiên hệ: ${$("#ce").value}\nChủ đề: ${$("#ct").value}\nLời nhắn: ${$("#cm").value}`;
 try{await navigator.clipboard.writeText(msg);$("#cres").textContent="Đã sao chép nội dung. Bạn có thể dán vào Zalo, email hoặc tin nhắn gửi cho đơn vị phụ trách."}catch(err){$("#cres").textContent="Không sao chép tự động được. Nội dung của bạn:\n"+msg;$("#cres").style.whiteSpace="pre-wrap"}});

// ===================== BA VÙNG =====================
const RI={vl:["my1","Cầu Mỹ Thuận, cù lao An Bình, Văn Thánh Miếu"],bt:["caimon","Xứ dừa, Cồn Phụng, làng hoa Cái Mơn"],tv:["baom","Chùa Khmer, Ao Bà Om, biển Ba Động"]};
$("#regions").innerHTML=Object.entries(REG).map(([r,n])=>`<button class="rg" type="button" data-r="${r}"><svg viewBox="0 0 400 380" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="380" fill="#151517"/><circle cx="300" cy="120" r="50" fill="#f2bfa6" opacity=".8"/><path d="M0 290 q100 -30 200 0 t200 0 V380 H0z" fill="${RC[r][1]}" opacity=".5"/></svg>${pimg(RI[r][0],900,n)}<span class="cr">Ảnh: ${esc(PH[RI[r][0]].a)}</span><div class="in2"><h3>${esc(n)}</h3><p>${esc(RI[r][1])}</p><span class="go">${H.filter(h=>h.r===r).length} nơi lưu trú →</span></div></button>`).join("");
$("#regions").querySelectorAll(".rg").forEach(b=>b.addEventListener("click",()=>{Object.assign(st,{r:b.dataset.r,area:"all",lim:24});syncFilters();render();document.getElementById("ketqua").scrollIntoView()}));

// ===================== ẢNH NỀN ĐẦU TRANG =====================
{const SL=["my1","caimon","baom","market","river"];const box=$("#slides"),cap=$("#cap"),dots=$("#dots");let cur=0,tm=null;
 box.innerHTML=SL.map((k,i)=>`<img src="${psrc(k,1600)}" alt="" ${i?'loading="lazy"':""} decoding="async">`).join("");
 const imgs=[...box.querySelectorAll("img")];
 dots.innerHTML=SL.map((k,i)=>`<button type="button" aria-label="Ảnh ${i+1}: ${esc(PH[k].t)}"></button>`).join("");
 const show=i=>{cur=(i+SL.length)%SL.length;imgs.forEach((im,n)=>im.classList.toggle("on",n===cur));dots.querySelectorAll("button").forEach((d,n)=>d.classList.toggle("on",n===cur));
  const k=SL[cur];cap.innerHTML=`${esc(PH[k].t)} · Ảnh: <a href="${plink(k)}" target="_blank" rel="noopener">${esc(PH[k].a)}</a>`;cap.classList.toggle("on",imgs[cur].complete&&imgs[cur].naturalWidth>0)};
 imgs.forEach((im,n)=>{im.addEventListener("load",()=>{if(n===cur)cap.classList.add("on")});im.addEventListener("error",()=>{im.style.display="none"})});
 const auto=()=>{clearInterval(tm);if(!matchMedia("(prefers-reduced-motion: reduce)").matches)tm=setInterval(()=>show(cur+1),6500)};
 dots.querySelectorAll("button").forEach((d,n)=>d.addEventListener("click",()=>{show(n);auto()}));show(0);auto()}

// ===================== THƯ VIỆN ẢNH =====================
{const G=["my1","anbinh","tienchau","vtm","market","brick","conphung","caimon","ndc","baom","badong","river","my2"];
 $("#gal").innerHTML=G.map((k,i)=>`<figure><div class="gi"><svg viewBox="0 0 420 290" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="420" height="290" fill="#151517"/><circle cx="320" cy="100" r="40" fill="#f2bfa6" opacity=".8"/><path d="M0 230 q105 -30 210 0 t210 0 V290 H0z" fill="${["#2f9e85","#7dbb4a","#e0a85a"][i%3]}" opacity=".45"/></svg>${pimg(k,900)}</div><figcaption><b>${esc(PH[k].t)}</b><span>Ảnh: <a href="${plink(k)}" target="_blank" rel="noopener">${esc(PH[k].a)}</a> · Wikimedia Commons</span></figcaption></figure>`).join("");
 const g=$("#gal"),step=()=>g.querySelector("figure").getBoundingClientRect().width+16;
 $("#gPrev").addEventListener("click",()=>g.scrollBy({left:-step(),behavior:"smooth"}));$("#gNext").addEventListener("click",()=>g.scrollBy({left:step(),behavior:"smooth"}));
 g.addEventListener("keydown",e=>{if(e.key==="ArrowRight"){e.preventDefault();g.scrollBy({left:step(),behavior:"smooth"})}if(e.key==="ArrowLeft"){e.preventDefault();g.scrollBy({left:-step(),behavior:"smooth"})}})}

// ===================== HIỆU ỨNG CUỘN =====================
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".statband h2,.stat,#vung h2,#vung .lead,.rg,#bando h2,#bando .lead,.mapw>*,#thamquan h2,#thamquan .lead,.sight,#anh h2,#kinhnghiem h2,.tgrid>div,.food,#lienhe h2,.contact>*,footer .fgrid>div").forEach((el,i)=>{el.classList.add("rv");el.style.transitionDelay=(i%4)*80+"ms";io.observe(el)});
const secs=["vung","ketqua","bando","thamquan","anh","kinhnghiem","lienhe"].map(id=>document.getElementById(id));
const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
 $("#prog").style.transform=`scaleX(${h>0?y/h:0})`;$("#nav").classList.toggle("scrolled",y>30);$("#toTop").classList.toggle("show",y>700);
 let c="top";secs.forEach(s=>{if(s&&s.getBoundingClientRect().top<120)c=s.id});
 document.querySelectorAll(".links a").forEach(a=>a.classList.toggle("act",a.getAttribute("href")==="#"+c))};
addEventListener("scroll",onScroll,{passive:true});onScroll();
$("#toTop").addEventListener("click",()=>scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}));
document.querySelectorAll(".stat b").forEach(b=>{const end=+b.textContent;if(!end||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const t0=performance.now()+300;
 const step=t=>{const k=Math.min(1,Math.max(0,(t-t0)/1400));b.textContent=Math.round(end*(1-(1-k)**3));if(k<1)requestAnimationFrame(step)};b.textContent="0";requestAnimationFrame(step)});
render();
}