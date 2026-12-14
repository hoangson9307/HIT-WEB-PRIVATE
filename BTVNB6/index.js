const products = [
  {
    id: 1,
    name: "Bàn phím cơ",
    price: 1200000,
    stock: 15,
    discountCode: "SALE10",
    isFeatured: true,
  },
  {
    id: 2,
    name: "Chuột không dây",
    price: 450000,
    stock: 0,
    discountCode: "",
    isFeatured: false,
  },
  {
    id: 3,
    name: "Tai nghe chụp tai",
    price: "850000",
    stock: 8,
    discountCode: null,
    isFeatured: true,
  },
  {
    id: 4,
    name: "Lót chuột cỡ lớn",
    price: 150000,
    stock: 25,
    discountCode: "0",
    isFeatured: false,
  },
  {
    id: 5,
    name: "Giá đỡ laptop",
    price: 320000,
    stock: -2,
    discountCode: undefined,
    isFeatured: false,
  },
];

//Cau1.1
console.log("Cau1.1");
for (const product of products) {
  console.log(`${product.name} - ${product.price}`);
}

//Cau1.2
console.log("Cau1.2");
for (const product of products) {
  if (product.isFeatured === true) {
    console.log(product.name);
  }
}

console.log("Cau1.3");
for (const product of products) {
  if (product.discountCode) {
    console.log(`${product.name} - ${product.discountCode}`);
  }
}

console.log("Cau2.1");
for (const product of products) {
  if (product.stock < 0) {
    console.error(`Loi! - ${product.name}: ${product.stock}`);
  }
}

console.log("Cau2.2");
for (const product of products) {
  if (product.stock === 0) {
    console.log(`Het hang - ${product.name}`);
  }
}

console.log("Cau2.3");
for (const product of products) {
  const isNumber = typeof product.price === "number";
  console.log(
    `${product.name}: ${isNumber ? "Là number" : `Không phải number (${typeof product.price})`}`,
  );
}

console.log("Cau3.1");
let totalStock = 0;
for (const product of products) {
  if (product.stock > 0) {
    totalStock = totalStock + product.stock;
  }
}
console.log(`Tong so luong hang ton kho hop le: ${totalStock}`);

console.log("Cau3.2");
let totalValue = 0;
for (const product of products) {
  const numberPrice = Number(product.price);
  totalValue = totalValue + product.price * product.stock;
}
console.log(`Tong: ${totalValue}`);

console.log("Cau3.3");
let dem = 0;
let demHetHang = 0;
for (const product of products) {
  if (product.stock > 0) {
    dem++;
  } else {
    demHetHang++;
  }
}
console.log(`San pham con hang: ${dem}`);
console.log(`San pham het hang: ${demHetHang}`);
