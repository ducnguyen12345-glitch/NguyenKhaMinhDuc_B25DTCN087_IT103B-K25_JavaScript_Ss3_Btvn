let numberOfTimes = parseInt(prompt("Hôm nay có bao nhiêu lượt mượn sách?"));
while(isNaN(numberOfTimes) || numberOfTimes <= 0 ) {
    numberOfTimes = parseInt(prompt("Vui lòng nhập số nguyên dương cho lượt mượn: "));
    
}
 
for(let i = 1; i <= numberOfTimes; i++) {
    console.log(`===Lượt mượn thứ ${i}`);
    
    let name = prompt("Tên người mượn: ");
    let bookName = prompt("Tên sách: ");
    let days = parseInt(prompt("Số ngày mượn: "));

    while(isNaN(days) || days < 1 || days > 30){
        days = parseInt(prompt("Vui lòng nhập ngày trong khoảng từ 1 -> 30: "));
    }

    if(days >= 14) {
        console.log("Mượn thành công");
        
    }else{
        console.log( "Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
        
    }
}

console.log('Tổng số lượt mượn ',numberOfTimes );
