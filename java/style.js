let products = [
    { id: 1, code: SP001, name: "Laptop Dell XPS 15", price: 25000000 },
    { id: 2, code: SP002, name: "iPhone 15 Pro Max", price: 32900000 },
    { id: 3, code: SP003, name: "Samsung Galaxy S24 Ultra", price: 28900000 },
    { id: 4, code: SP004, name: "Tai nghe AirPods Pro 2", price: 5990000 },
    { id: 5, code: SP005, name: "Bàn phím cơ Logitech MX Keys", price: 2990000 },
    { id: 6, code: SP006, name: "Chuột không dây Logitech MX Master 3", price: 2490000 },
    { id: 7, code: SP007, name: "Màn hình Dell UltraSharp U2720Q", price: 12900000 },
    { id: 8, code: SP008, name: "MacBook Pro 14 inch M3", price: 45900000 },
    { id: 9, code: SP009, name: "iPad Pro 12.9 inch M2", price: 28900000 },
    { id: 10, code: SP0010, name: "Loa Bluetooth JBL Flip 6", price: 3990000 },
];

let danhSach = [];

function themSanPham(){

let ma = document.getElementById("ma").value;
let ten = document.getElementById("ten").value;
let gia = document.getElementById("gia").value;

if(ma == ""){
alert("Mã sản phẩm không được để trống!");
return;
}

for(let i=0;i<danhSach.length;i++){
if(danhSach[i].ma == ma){
alert("Mã sản phẩm đã tồn tại!");
return;
}
}

if(ten == ""){
alert("Tên sản phẩm không được để trống!");
return;
}

if(ten.length < 3){
alert("Tên sản phẩm phải có ít nhất 3 ký tự!");
return;
}

if(gia == ""){
alert("Giá sản phẩm không được để trống!");
return;
}

if(gia <= 0 || gia < 1000){
alert("Giá sản phẩm phải >= 1000!");
return;
}

let sanPham = {
ma: ma,
ten: ten,
gia: gia
};

danhSach.push(sanPham);

hienThi();

document.getElementById("ma").value="";
document.getElementById("ten").value="";
document.getElementById("gia").value="";

alert("Thêm sản phẩm thành công!");
}

function hienThi(){

let bang = document.getElementById("bang");
bang.innerHTML="";

for(let i=0;i<danhSach.length;i++){

bang.innerHTML +=
"<tr>"+
"<td>"+(i+1)+"</td>"+
"<td>"+danhSach[i].ma+"</td>"+
"<td>"+danhSach[i].ten+"</td>"+
"<td>"+Number(danhSach[i].gia).toLocaleString('vi-VN')+" đ</td>"+
"</tr>";

}

}