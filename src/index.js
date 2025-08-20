import createItem from "./services/item.js";
import * as cartService from "./services/cart.js"

const myCart = [];

console.log('Bem-vindo ao seu carrinho da Shopee! \n');

const item1 = await createItem('hotWheels ferrari', 20.99, 1);
const item2 = await createItem('hotWheels lamborghini', 39.99, 3); 

await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

// exibindo lista atual
await cartService.displayCart(myCart);

// removendo item
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);

// deletando item
//await cartService.deleteItem(myCart, item2.name);

// exibindo a lista atualizada
await cartService.displayCart(myCart);


const tot = await cartService.calculateTotal(myCart);




