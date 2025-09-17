// export let cart=JSON.parse(localStorage.getItem('cart')) || [];

// if (cart.length === 0) {
//   cart = [
//     {
//       productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
//       quantity: 2,
//       deliveryOptionId: '1'
//     },
//     {
//       productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
//       quantity: 1,
//       deliveryOptionId: '2'
//     }
//   ];
// }

// function saveToStorage(){
//   localStorage.setItem('cart',JSON.stringify(cart));
  
// }
// export function addToCart(productId){
//           let matchingItem;

//              cart.forEach((item)=>{
//               if(productId===item.productId){
//                 matchingItem=item;
//               }
//              });
//              if(matchingItem){
//               matchingItem.quantity+=1;
//              }
//              else{
//             cart.push({
//               productId:productId,
//               quantity:1,
//               deliveryOptionId:'2'

//              });
//              }

//                saveToStorage();

//         }
        
      

      

//        export  function removeFromCart(productId){
//           const newCart=[];

//           cart.forEach((cartItem)=>{
//             if(cartItem.productId !== productId){
//             newCart.push(cartItem);
//           }

//           });
//            cart = newCart;
//           saveToStorage();
          
         
//         }
        
//         export function updateDeliveryOption(productId,deliveryOptionId){
//           let matchingItem;

//                       cart.forEach((item)=>{
//                         if(productId===item.productId){
//                           matchingItem=item;
//                         }
//                       });
//                       matchingItem.deliveryOptionId=deliveryOptionId;

//                       saveToStorage();
//         }


export let Cart = {
  cart: JSON.parse(localStorage.getItem('cart')) || [],

  // initialize default items if cart is empty
  init() {
    if (this.cart.length === 0) {
      this.cart = [
        {
          productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity: 2,
          deliveryOptionId: '1'
        },
        {
          productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
          quantity: 1,
          deliveryOptionId: '2'
        }
      ];
      this.saveToStorage();
    }
  },

  saveToStorage() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
  },

  addToCart(productId) {
    let matchingItem = this.cart.find(item => item.productId === productId);

    if (matchingItem) {
      matchingItem.quantity += 1;
    } else {
      this.cart.push({
        productId: productId,
        quantity: 1,
        deliveryOptionId: '2'
      });
    }
    this.saveToStorage();
  },

  removeFromCart(productId) {
    this.cart = this.cart.filter(cartItem => cartItem.productId !== productId);
    this.saveToStorage();
  },

  updateDeliveryOption(productId, deliveryOptionId) {
    let matchingItem = this.cart.find(item => item.productId === productId);
    if (matchingItem) {
      matchingItem.deliveryOptionId = deliveryOptionId;
      this.saveToStorage();
    }
  },

  getCart() {
    return this.cart;
  }
};

// initialize when module is loaded
Cart.init();
