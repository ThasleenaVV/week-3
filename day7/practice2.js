


const employees = [
  {
    name: "John",
    salaries: { jan: 3000, feb: 3200, mar: 3100 }
  },
  {
    name: "Emma",
    salaries: { jan: 4000, feb: 4200, mar: 4100 }
  },
  {
    name: "Mike",
    salaries: { jan: 3500, feb: 3600, mar: 3700 }
  }
]; 
  let total1 = employees.forEach((value) => {
  let totalSalary=Object.values(value.salaries).reduce((sum,value)=>sum+value,0)
  console.log(value.name + ":" +totalSalary)
  })



//Find total marks of all students(all subjectres) using reduce
const students = [
  { name: "Meera",marks: {math: 78, english: 66, science: 81} },
  { name: "Rahul", marks: {math: 92, english: 74, science: 88} },
  { name: "Anu", marks: {math: 55, english: 65, science: 81} }
];
let total=students.reduce((sum,el)=>{
  for (let mk in el.marks){
    sum=sum+el.marks[mk]
  }
  return sum
},0)
console.log('Total',total)



//Create new Arr like :
// [{ name:"Meera", total:225 },...]
const students1 = [
  { name: "Meera",marks: {math: 78, english: 66, science: 81} },
  { name: "Rahul", marks: {math: 92, english: 74, science: 88} },
  { name: "Anu", marks: {math: 55, english: 65, science: 81} }
];
  let newArray=students1.map((el)=>{
    return {
      name:el.name,
      total:el.marks.math+el.marks.english+el.marks.science
    }
  })
  console.log(newArray)



//Who scored 90+ mark in any sub?   (Using filter find out)
  const students2 = [
  { name: "Meera",marks: {math: 78, english: 66, science: 81} },
  { name: "Rahul", marks: {math: 92, english: 74, science: 88} },
  { name: "Anu", marks: {math: 55, english: 65, science: 81} }
];
let highMark = students2.filter((el)=>{
  return el.marks.math>=90||el.marks.english>=90||el.marks.science>=90
}).map((el)=>{       //This map for getting the name
  return el.name
})
console.log(highMark)


//sum using reduce
 //  let a2=[{ numbers: [1,2,3], { numbers: [4,5] },{ numbers: [6] } }]
    



const orders = [
  {
    orderId: 1,
    items: [
      { name: "Pen", price: 10 },
      { name: "Book", price: 50 }
    ]
  },
  {
    orderId: 2,
    items: [
      { name: "Bag", price: 500 }
    ]
  },
  {
    orderId: 3,
    items: [
      { name: "Pencil", price: 5 },
      { name: "Notebook", price: 40 }
    ]
  }
];
 const order=orders.map(order => {
  const total = order.items.reduce ((sum,item) => sum+item.price,0);
return { orderId: order.orderId, totalAmount:total };
 });
 order.forEach(order => {
  console.log(`Order ${order.orderId} - Total: ${order.totalAmount}`);
 });




