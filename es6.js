// map to an Array

const products =[
    {id:1, name: "iphone", color:"black", price: 1200, brand:"apple"},
    {id:2, name: "xioami", color:"gold", price: 100, brand:"xioami"},
    {id:3, name: "samsung", color:"gold", price: 1500, brand:"sam"},
    {id:4, name: "iphone", color:"gold", price: 1000, brand:"apple"},
    {id:5, name: "xioami", color:"black", price: 1100, brand:"xioami"},
];

const newProducts = products.map(p => {
    if(p.brand === "apple"){
        p.price = p.price + 100;
    }
    return p;
})

// console.log(newProducts)

// filter

const newProducts2 = products.filter(p => p.name === "iphone");
// console.log(newProducts2)

// find
/**
 * 
 * 
 * */ 
const singleProduct = products.find(p=>p.id === 3);
console.log(singleProduct)

// forEach method
/**
 * 1. doesn't return
 * 2. Shows value as an object
 * */ 

products.forEach(product =>{
    if(product.brand === "apple"){
        // console.log(product)
    }
})