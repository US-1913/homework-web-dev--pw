let product_price = 500
let quantity=5
let total_value_without_discount= product_price*quantity

let discount = 10/100

let final_bil = total_value_without_discount-(total_value_without_discount*discount)


console.log(`
product_price               ${product_price}
quantity                    ${quantity}
_______________________________________________
total                       ${total_value_without_discount}
discount                    10% OFF

_________________________________________________

grand total                 ${final_bil}`)