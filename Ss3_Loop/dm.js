// Loại vòng eặp biếtetrước số lần lặp (for)
for (let i = 1; i <= 10; i++) {
    // Thân của vòng lặp - Xử lí các logic
    console.log("Hello lần thứ ", i);
    
}

// Cú pháp viết tắ của vòng lặp for

let i =1;
for(; i<=10; ){
    console.log("INdex vị triss thứ ", i);
    
    i++
}

// Vòng lặp không biết trước được số lần lặp(while/do-while)
let num = 1;
while(num <= 10) {
    console.log("num = ", num);
    num++;
}


// Yêu câu người dùng nhập mk cho đến khi mk đúng thì chương trình dừng
let password = "";
while(password !== "123") {
    password = prompt("Nhập mật khẩu: ");

}
console.log("Đăng nhập thành công!");

//Yêu cầu người dùng nhập 1 số cho đến khi nó là số nguyên dương
let number = "";
while(number <= 0) {
    number = +prompt("Nhập số: ")

}
console.log(" số nguyên dương vừa nhập là ", number);

//Vòng lặp do-while
let firstNumber = 1;
do{
    console.log(firstNumber);
    firstNumber++;
}while(firstNumber <= 10);

//Yêu cầu người dùng nhập mật khẩu, ít nhât 1 lần, tối đa được 3 lần
let password1="";
let count = 0;
do{
    password1 = prompt("Nhập mật khẩu: ");

    if (password1 !== 36) {
        count++;
        if (count === 3) {
            console.log("Nhập quá số lần");
            break;
        }
    }else{
        console.log("Đăng nhập thành công");
        
    }


}while(password1 !== "36" && count < 3);


//Nâng cao vòng lặp lồng nhau
// In ra bảng cửu chương

for (let i = 1; i<10; i++) {
    console.log("Bảng cửu chương ", i);
    for (let j = 1; j < 10; j++) {
        
    }
}



