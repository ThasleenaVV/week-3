const orders = [
{ orderId: 1, items: [{ name: "Pen", price: 10 }, { name: "Book", price: 50 }] },
{ orderId: 2, items: [{ name: "Bag", price: 500 }] },
{ orderId: 3, items: [{ name: "Pencil", price: 5 }, { name: "Notebook", price: 40 }] }
];
const order = orders.map(order=>{
    const total = order.items.reduce((sum,item)=> {
        return sum+item.price},0);
    return {orderId:order.orderId,total:total}
    });
    order.forEach(order=>{
     console.log(`order${order.orderId}-Total:${order.total}`);  
    });
    
