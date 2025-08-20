// criar item com subtotal certo
const createItem = async (name, price, quantity) => {
    return {
        name,
        price,
        quantity,
        subTotal: () => price * quantity,
    }
}

export default createItem;