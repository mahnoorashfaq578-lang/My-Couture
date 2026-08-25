let names = [];
let prices = [];
let images = [];
let quantity = [];

let buttons = document.querySelectorAll(".add-btn");
let cartSection = document.querySelector(".cart-section");
let cartItems = document.getElementById("cart-items");
let cartCount = document.getElementById("cart-count");
let totalPrice = document.getElementById("total-price");
let closeCart = document.getElementById("close-cart");
let checkoutBtn = document.querySelector(".checkout-btn");
let successMessage = document.getElementById("success-message");
let closeMessage = document.getElementById("close-message");

// add to cart

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        let card = button.parentElement;
        let name = card.querySelector("h2").innerText;
        let price = card.querySelector(".price").innerText;
        let image = card.querySelector("img").src;
        let index = names.indexOf(name);

        if (index !== -1) {
            quantity[index]++;
        } else {
            names.push(name);
            prices.push(price);
            images.push(image);
            quantity.push(1);
        }
        cartSection.style.display = "block";
        showCart();
    });
});

// SHOW CART 

function showCart() {
    cartItems.innerHTML = "";
    let total = 0;
    for (let i = 0; i < names.length; i++) {
        cartItems.innerHTML +=
    '<div class="cart-item">' + 
     '<img src="' + images[i] + '">' +

    '<div class="cart-item-info">' +

    '<h3>' + names[i] + '</h3>' +
    '<p>' + prices[i] + '</p>' +
    '<div class="qty-box">' +

    '<button onclick="minusItem(' + i + ')">-</button>' +
    '<span>' + quantity[i] + '</span>' +
    '<button onclick="plusItem(' + i + ')">+</button>' +
    '</div>' +
    '</div>' +
    '<button class="delete-btn" onclick="deleteItem(' + i + ')">' +  '<i class="fa-solid fa-trash"></i>' + '</button>' +

    '</div>';

    let number = Number(
        prices[i]
        .replace("Rs.", "")
        .replace(",", "")
        );
        total = total + (number * quantity[i]);
    }

    let count = 0;
    for (let i = 0; i < quantity.length; i++) {
    count = count + quantity[i];
}
   cartCount.innerText = count;
   totalPrice.innerText = "Rs. " + total;
}

// DELETE

function deleteItem(index) {
    names.splice(index, 1);
    prices.splice(index, 1);
    images.splice(index, 1);
    quantity.splice(index, 1);
    showCart();

    if (names.length === 0) {
        cartSection.style.display = "none";
    }
}
// plus 
function plusItem(index) {
    quantity[index]++;
    showCart();
}

// minus 
function minusItem(index) {

    if (quantity[index] > 1) {
        quantity[index]--;
    } else {
        deleteItem(index);
    }

    showCart();
}
//  CLOSE CART 

closeCart.addEventListener("click", function() {
    cartSection.style.display = "none";
});


// CHECKOUT

checkoutBtn.addEventListener("click", function() {
    successMessage.style.display = "block";
});

//  CLOSE SUCCESS MESSAGE 

closeMessage.addEventListener("click", function() {
    successMessage.style.display = "none";


});