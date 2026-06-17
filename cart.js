export const cart =
JSON.parse(localStorage.getItem('cart')) || [];

// Function Add To Cart
export function addToCart(productId){

  let matchingItem;

  cart.forEach((item) => {
    if(productId === item.productId){
      matchingItem = item;
    }
  });

  if(matchingItem){
    matchingItem.quantity += 1;
  } else {
    cart.push({
      productId: productId,
      quantity: 1
    });
  }

  // Cart ko hamesha save karo
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Function Remove From Cart
export function removeFromCart(productId) {
  const index = cart.findIndex((item) => item.productId === productId);
  
  if (index > -1) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
  }
}

