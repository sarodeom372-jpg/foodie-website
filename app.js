var swiper = new Swiper(".mySwiper", {
    navigation: {
        nextEl: "#next",
        prevEl: "#prvice",
    },
});

const cartIcon = document.querySelector(".cart-icon");
const cartTab = document.querySelector(".cart-tab");
const closebutton = document.querySelector(".close-btn");
const cardlist = document.querySelector(".card-list");
const cartList = document.querySelector(".cart-list");
const cartTotal = document.querySelector(".cart-total");
const cartvalue=document.querySelector(".cart-value");
const hamburger=document.querySelector(".hamburger");
const mobilemenu=document.querySelector(".mobile");

hamburger.addEventListener("click",()=>{
    mobilemenu.classList.toggle(
    "mobile-active");
})

let items = [
    {
        "id": 1,
        "name": "Chicken Roll",
        "price": "$9.67",
        "image": "Chicken-roll.png"
    },

    {
        "id": 2,
        "name": "pizza",
        "price": "$10.99",
        "image": "pizza.png",
    },

    {
        "id": 3,
        "name": "sandwich",
        "price": "$13.45",
        "image": "sandwich.png"
    },

    {
        "id": 4,
        "name": "Spring Roll",
        "price": "$10.89",
        "image": "spring-roll.png"
    },


    {
        "id": 5,
        "name": "Fried Chicken",
        "price": "$56.8",
        "image": "fried-Chicken.png"
    },

    {
        "id": 6,
        "name": "Lasagna",
        "price": "$88.2",
        "image": "lasagna.png"
    },
    {
        "id": 7,
        "name": "sandwich",
        "price": "$15.1",
        "image": "sandwich.png"
    },
    {
        "id": 8,
        "name": "pizza",
        "price": "$19.8",
        "image": "pizza.png",
    },
];




items.forEach((item) => {
    let card = document.createElement("div");
    card.classList.add("order-card");
    card.innerHTML = `
        <div class="card-image">
            <img src="${item.image}" alt="">
        </div>
        <h4>${item.name}</h4>
        <h4 class="price">${item.price}</h4>
        <a href="#" class="btn card-btn">Add to cart</a>
        `;

    cardlist.appendChild(card);

    const cardBtn = card.querySelector(".card-btn");
    cardBtn.addEventListener("click", (e) => {
        e.preventDefault();
        addtocart(item);



    });
});

let cartProduct = [];

const updatetotal = () => {
    let totalprice = 0;
    let totalquantity = 0;

    document.querySelectorAll(".item").forEach(item => {

        const quantityEl = item.querySelector(".quantity-value");
        const priceEl = item.querySelector(".item-total");

        if (priceEl && quantityEl) {   // ✅ dono check
            const price = parseFloat(priceEl.textContent.replace("$", ""));
            const quantity = parseFloat(quantityEl.textContent);

            totalprice += price;
            totalquantity += quantity;
        }
    });

    cartTotal.textContent = `$${totalprice.toFixed(2)}`;

    if (cartvalue) {
        cartvalue.textContent = totalquantity;
    }
};



const addtocart = (item) => {

    const existingProduct = cartProduct.find(itemss => itemss.id === item.id);
    if (existingProduct) {
        alert("already exstied")
        return;
    }
    cartProduct.push(item);

    let quantity1 = 1;
    let price = parseFloat(item.price.replace('$', ''));

    const cartItem = document.createElement("div");
    cartItem.classList.add("item");
    cartItem.innerHTML = `
      <div class="item-image">
            <img src="${item.image}" alt="">
         </div>
             <div>
                <h4>${item.name}</h4>
                 <h4 class="item-total">${item.price}</h4>
             </div>
                                
            <div class="flex">
                 <a href="#" class="quantity-btn minus">
                <i class="fa-solid fa-minus"></i>
                </a>
                <h4 class="quantity-value">${quantity1}</h4>
                 <a href="#" class="quantity-btn plus">
                 <i class="fa-solid fa-plus"></i>
                 </a>
                </div>
    `;
    cartList.appendChild(cartItem);
    updatetotal();

    const plusBtn = cartItem.querySelector(".plus");
    const quantityValue = cartItem.querySelector(".quantity-value");
    const itemTotal = cartItem.querySelector(".item-total");
    const minusBtn = cartItem.querySelector(".minus");

    plusBtn.addEventListener("click", (e) => {
        e.preventDefault()
        quantity1++;
        quantityValue.textContent = quantity1;
        itemTotal.textContent = `$${(price * quantity1).toFixed(2)}`;
        updatetotal();
    });

    minusBtn.addEventListener("click", (e) => {
        e.preventDefault();
        if (quantity1 > 1) {
            quantity1--;
            quantityValue.textContent = quantity1;
            itemTotal.textContent = `$${(price * quantity1).toFixed(2)}`;

        } else {
            cartItem.remove();
            cartProduct = cartProduct.filter(p => p.id !== item.id);
        }
        updatetotal()

        
    })

}


cartIcon.addEventListener("click", () => {
    cartTab.classList.add("cart-tab-active")
});

closebutton.addEventListener("click", () => {
    cartTab.classList.remove("cart-tab-active")
});

