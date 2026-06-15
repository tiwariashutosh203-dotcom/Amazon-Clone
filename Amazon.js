
import { cart } from './cart.js';

const products = [
{
  id:'boat-headphone',
  image:'images/boatHeadphone.jpg',
  name:'Boat Headphones',
  price:999,
  rating:{
    stars:4.5,
    count:12500
  }
},

{
  id:'electric-bike',
  image:'images/Bike.jpg',
  name:'Electric-Bike',
  price:1330000,
  rating:{
    stars:4.5,
    count:12500
  }
},

{
  id:'chips-lays',
  image:'images/chips.jpg',
  name:'Chips-Lase',
  price:50,
  rating:{
    stars:4.5,
    count:12500
  }
},

{
  id:'coca-cola',
  image:'images/coldrink.jpg',
  name:'COca-Cola',
  price:50,
  rating:{
    stars:4.5,
    count:12500
  }
},

{
  id:'earbuds',
  image:'images/earBuds.jpg',
  name:'earBuds',
  price:990,
  rating:{
    stars:4.5,
    count:12500
  }
},

{
  id:'iphone-16-pro-max',
  image:'images/iphone16pro-max.jpg',
  name:'phone-16-ProMax',
  price:154000,
  rating:{
    stars:4.5,
    count:12500
  }
},

{
  id:'keyboard',
  image:'images/keyboard.jpg',
  name:'Keyboard',
  price:500,
  rating:{
    stars:4.5,
    count:12500
  }
},

{
  id:'macbook',
  image:'images/mackbook.jpg',
  name:'MackBOOK',
  price:110000,
  rating:{
    stars:4.5,
    count:12500
  }
},

{
  id:'moto-g96',
  image:'images/motog96.jpg',
  name:'Moto-G96',
  price:21000,
  rating:{
    stars:4.5,
    count:12500
  }
},

{
  id:'noise-watch',
  image:'images/NoiseSmartWatch.webp',
  name:'Noise-watch',
  price:5000,
  rating:{
    stars:4.5,
    count:12500
  }
},

{
  id:'trimax',
  image:'images/pen.jpg',
  name:'Trimax',
  price:100,
  rating:{
    stars:4.5,
    count:12500
  }
},

{
  id:'samsung-s26',
  image:'images/samsungMobile.jpg',
  name:'Samsung-S26',
  price:150000,
  rating:{
    stars:4.5,
    count:12500
  }
},

{
  id:'sony-tv',
  image:'images/tV.jpg',
  name:'Sony-New-Tv',
  price:40000,
  rating:{
    stars:4.5,
    count:12500
  }
},

{
  id:'wallet',
  image:'images/wallet.jpg',
  name:'PureLeather-Wallet',
  price:150,
  rating:{
    stars:4.5,
    count:12500
  }
},

{
  id:'drone',
  image:'images/droneImg.jpg',
  name:'Drone-By-satvikGroup',
  price:2000,
  rating:{
    stars:4.5,
    count:12500
  }
},
{
     id:'drone',
  image:'images/droneImg.jpg',
  name:'Drone-By-satvikGroup',
  price:2000,
  rating:{
    stars:4.5,
    count:12500
  }
   
}

];

//store html
let productsHTML = '';
//create html
products.forEach((product) => {

  productsHTML += ` 
  
  <div class="product-box">

    <img src="${product.image}" alt="${product.name}">

    <h3>${product.name}</h3>

    <p class="price">
      ₹${product.price}
    </p>

    <p>
      ⭐⭐⭐⭐☆ ${product.rating.stars}
      (${product.rating.count})
    </p>

    <button
      class="Add-to-cart js-add-to-cart"
      data-product-id="${product.id}">   
      Add to Cart
    </button>

  </div>
`;
  
});
//store product selected by user in cart


document.querySelector('.js-product-grid')
.innerHTML = productsHTML;

document.querySelectorAll('.js-add-to-cart')
.forEach((button) => {

  button.addEventListener('click', () => {
//jaise hi product select thir name also
    const productId =
      button.dataset.productId;

      //if product in cart so increase by 1 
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

 //ab ham sabhi product 
 // jo slect kiye he 
 // unki quantityt ko add kr denge
 let cartQuantity=0;
 cart.forEach((item)=>{
    cartQuantity+=item.quantity;
 });

 console.log("cartQuantity:"+cartQuantity);
//to displY cartQuantity on page use DOM
document.getElementById('cart-count').innerHTML=cartQuantity;

//console.log(cart);

  });

});