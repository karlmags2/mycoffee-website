function login() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "1234") {

        const loginBox = document.querySelector(".login-box");

        // Play login animation
        loginBox.style.animation = "loginSuccess .7s forwards";

        // Show main page after animation
        setTimeout(() => {
            document.getElementById("loginPage").style.display = "none";
            document.getElementById("mainPage").style.display = "block";
        }, 700);

    } else {

        document.getElementById("loginError").innerHTML =
            "Invalid username or password.";

    }
}
let cart = [];

function addToCart(name, price) {

    let item = cart.find(product => product.name === name);

    if(item){
        item.qty++;
    }else{
        cart.push({
            name,
            price,
            qty:1
        });
    }

    displayCart();
}

function increaseQty(index){
    cart[index].qty++;
    displayCart();
}

function decreaseQty(index){

    if(cart[index].qty > 1){
        cart[index].qty--;
    }else{
        cart.splice(index,1);
    }

    displayCart();
}

function removeItem(index){
    cart.splice(index,1);
    displayCart();
}

function clearCart(){
    cart = [];
    displayCart();

    document.getElementById("cash").value="";
    document.getElementById("change").textContent="0.00";
}

function displayCart(){

    const tbody=document.querySelector("#cartTable tbody");

    tbody.innerHTML="";

    let total=0;

    cart.forEach((item,index)=>{

        let itemTotal=item.price*item.qty;

        total+=itemTotal;

        tbody.innerHTML+=`
        <tr>
            <td>${item.name}</td>
            <td>₱${item.price.toFixed(2)}</td>

            <td>
                <button onclick="decreaseQty(${index})">-</button>

                ${item.qty}

                <button onclick="increaseQty(${index})">+</button>
            </td>

            <td>₱${itemTotal.toFixed(2)}</td>

            <td>
                <button onclick="removeItem(${index})">Remove</button>
            </td>
        </tr>
        `;
    });

    document.getElementById("total").textContent=total.toFixed(2);

    calculateChange();
}

function calculateChange(){

    let total=parseFloat(document.getElementById("total").textContent);

    let cash=parseFloat(document.getElementById("cash").value)||0;

    let change=cash-total;

    document.getElementById("change").textContent=
        change>=0 ? change.toFixed(2) : "0.00";
}

function checkout(){

    if(cart.length===0){
        alert("Cart is empty!");
        return;
    }

    let total=parseFloat(document.getElementById("total").textContent);

    let cash=parseFloat(document.getElementById("cash").value)||0;

    if(cash<total){
        alert("Not enough cash!");
        return;
    }

    alert(
`Receipt

Items: ${cart.length}

Total: ₱${total.toFixed(2)}

Cash: ₱${cash.toFixed(2)}

Change: ₱${(cash-total).toFixed(2)}

Thank you!`
    );

    clearCart();
}