// show real products
const products = [
    {
        name: "Blue Chair",
        headline: "Comfortable chair",
        price: "15,000",
        image: "https://images.unsplash.com/photo-1506898667547-42e22a46e125?q=80&w=1006&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "White Chair",
        headline: "Foldable Chair for travel",
        price: "20,000",
        image: "https://plus.unsplash.com/premium_photo-1668073439372-2ceafa1222b7?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "Traditional old Chair",
        headline: "Wooden chair",
        price: "10,000",
        image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
]
function addProduct() {
    let clutter = '';
    products.forEach(function (prod,idx) {
        clutter += `<div class="card">
                <img id="im" src="${prod.image}" alt="">
                <h4>${prod.name}</h4>
                <p>${prod.headline}</p>
                <p class="price">&#8377; ${prod.price}</p>
                <div data-index="${idx}" class="plus add"><i data-index="${idx}" class="plus ri-add-line"></i></div>
            </div>`;
    })
    document.querySelector('.sec3').innerHTML = clutter;
}
addProduct();
// show real popular products
const popular = [
    {
        name: "Red Chair",
        headline: "Stylish chair",
        price: "15,000",
        image: "https://images.unsplash.com/photo-1659246973603-748505504837?q=80&w=1015&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "White Chair",
        headline: "Foldable Chair for travel",
        price: "20,000",
        image: "https://plus.unsplash.com/premium_photo-1668073439372-2ceafa1222b7?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "Traditional old Chair",
        headline: "Wooden chair",
        price: "10,000",
        image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
]
function addPopular(){
    let clutter = '';
    popular.forEach(function(prod){
        clutter += `<div class="pop-card">
                    <img src="${prod.image}" alt="">
                    <div class="content">
                        <div>
                            <h4>${prod.name}</h4>
                            <p>${prod.headline}</p>
                        </div>
                        <p class="price">&#8377; ${prod.price}</p>
                    </div>
                </div>`
    })
    document.querySelector('.pop-cards').innerHTML = clutter;
}
addPopular();
// on click of add button add it to the cart
const cart = [];
function addToCart(){
    document.querySelector('.sec3').addEventListener('click',function(details){
        if(details.target.classList.contains('plus')){
            cart.push(products[details.target.dataset.index]);
        }
    })
}
addToCart();

function showCart(){
    document.querySelector('.cart').addEventListener('click',function(){
        document.querySelector('.items').style.display = 'inherit';
        let clutter = '';
        cart.forEach(function(prod){
            clutter += `<div class="item">
                    <img src="${prod.image}" alt="">
                    <div>
                        <h4>${prod.name}</h4>
                        <p>&#8377; ${prod.price}</p>
                    </div>
                </div>`;
        })
        document.querySelector('.items').innerHTML = clutter;
    })
}
showCart();