let cart = [];

function addToCart(product){
  cart.push(product);
  alert(product + " added to cart");
  localStorage.setItem("cart", JSON.stringify(cart));
}

document.addEventListener("DOMContentLoaded", ()=>{
  const list = document.getElementById("cartItems");
  if(list){
    let stored = JSON.parse(localStorage.getItem("cart")) || [];
    stored.forEach(item=>{
      let li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
  }
});