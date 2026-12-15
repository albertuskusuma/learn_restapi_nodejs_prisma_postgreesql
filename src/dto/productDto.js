export const ProductDto = (p) => {
    return {
        id: p.id,
        name: p.name,
        price: p.price,
        description: p.description,
        image: p.image,
    }
}