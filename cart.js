export const cart=[];

//function add to cart
 export function addToCart(productId){
   let machingItem;
      cart.forEach((item)=>{
        if(productId===item.productId){
            machingItem=item;
        }
      });
      //agr he phle se
      if(machingItem){
        machingItem.quantity+=1;
      }else{ 
    cart.push({
      productId: productId,
      quantity: 1
    });
 }
}
