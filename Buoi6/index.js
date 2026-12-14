console.log("Hello World");
console.log();

//typescript
//var(khong dung cai nay) , let , const(bien cuc bo)

/*cac kieu bien
 1. Number(kieu so)
 vi du:
    let a = 5 => Js nos se hieu la kieu so trong do bien a co gia tri bang 5

2.String(kieu chuoi)
    vi du:
    let name = "Son"

3.Mang
vi du:
     let numbers= [1, 2, 3]

4.bolean
    true - false

5.Object
    
*/

/* vi du : tao ra 1 mang co cac doi tuong la sinh vien
            cac truong du lieu la : ten tuoi lop
*/
{
  let a = 5;
  let numbers = [1, 2, 3];
  console.log(numbers);
  let name = "Son";
  console.log(name);

  let isMarried = false;
  if (isMarried) console.log("Married");
  console.log("Not Married");
}
const products = {
  name: "Samsung",
  price: 20000,
  brand: "samsung",
};
console.log(products);

const listuser = [
  {
    name: "Son",
    age: 19,
    class: "KTPM",
  },

  {
    name: "Chinh",
    age: 19,
    class: "CNTT",
  },

  {
    name: "Duong",
    age: 19,
    class: "HTTT",
  },

  {
    name: "Sieu nhan dien quang",
    age: 19,
    class: "KTPM",
  },
];
console.log(listuser);
console.log(typeof listuser);

{
  console.log("Bai 1");
  const chanle = 0;
  console.log(chanle);
  if (chanle % 2 === 0) console.log("So chan");
  else console.log("So le");
}
{
  console.log("Bai 2");
  const diem = 8;
  if (diem < 0 || diem > 10) {
    console.log("Diem khong hop le!");
  } else {
    console.log("Diem hop le!");
  }
  if (diem <= 8) console.log("Diem thuoc 8 -> 10");
  else if (diem);
}
