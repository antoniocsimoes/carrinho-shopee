// adicionar item ao carrinho
const addItem = async (userCart, item) => {
    userCart.push(item);
}

// remover item do carrinho
const removeItem = async (userCart, item) => {        
    const indexFound = userCart.findIndex((p) => p.name === item.name);    
    
    if (indexFound == -1) {
        console.log("item não encontrado");
        return;
    }
    
    if (userCart[indexFound].quantity > 1) {
        userCart[indexFound].quantity -= 1;
        return;
    }
    
    if (userCart[indexFound].quantity == 1) {
        userCart.splice(indexFound, 1);
        return;
    }

    // const deleteIndex = index - 1;
    // if (index >= 0 && index < userCart.length) {
    //     userCart.splice(deleteIndex, 1);
    // }
}

// deletar item do carrinho
const deleteItem = async (userCart, nameItem) => {
    console.log(`Item a ser deletado - ${nameItem} \n`);
    const index = userCart.findIndex((item) => item.name === nameItem);

    if (index !== -1) {
        userCart.splice(index, 1);
    }    
}

// calular total do carrinho
const calculateTotal = async (userCart) => {
    console.log(`\nCarrinho Shopee`);
    const result = userCart.reduce((total, item) => total + item.subTotal(), 0);
    console.log(`Total: ${result}\n`);
    return result;
}

// exibir conteúdo do meu carrinho
const displayCart = (userCart) => {
    console.log('\nLista - carrinho da Shopee:')
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - R$${item.price} - Quantidade: ${item.quantity}x | SubTotal = ${item.subTotal()}`);
    })
}

export {
    addItem,
    removeItem,
    deleteItem,
    calculateTotal,
    displayCart
}
