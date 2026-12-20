for(var i = 0; i <= 5; i++){ // Vòng lặp ngoài: tạo 6 hàng (i từ 0 đến 5)
            for(var j = 0; j <= 10; j++){ // Vòng lặp trong: tạo 11 cột mỗi hàng (j từ 0 đến 10)
                if(i % 2 == 0){ // Kiểm tra nếu chỉ số hàng i là số chẵn (0, 2, 4)
                    document.write("<div class='square1'></div>"); // Ghi ra 1 ô vuông màu xám (square1)
                }else{ // Ngược lại, nếu chỉ số hàng i là số lẻ (1, 3, 5)
                    document.write("<div class='square2'></div>"); // Ghi ra 1 ô vuông màu đỏ (square2)
                }
            }
            document.write("<div style='clear:both'></div>"); // Xóa float để xuống dòng sang hàng mới
        }