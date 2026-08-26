let cart = [];

function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    updateCart();

    alert(name + " added to your cart! 🎀");
}


function updateCart() {

    const cartItems =
        document.getElementById("cartItems");

    const cartCount =
        document.getElementById("cartCount");

    const totalElement =
        document.getElementById("total");

    cartCount.innerText = cart.length;

    if (cart.length === 0) {

        cartItems.innerHTML =
            "Your cart is empty.";

        totalElement.innerText = "0";

        return;
    }

    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `
            <div>
                <strong>${item.name}</strong>
                - ₹${item.price}

                <button
                    onclick="removeItem(${index})">
                    Remove
                </button>
            </div>

            <hr>
        `;
    });

    totalElement.innerText = total;
}


function removeItem(index) {

    cart.splice(index, 1);

    updateCart();
}


function showCart() {

    document
        .getElementById("cart")
        .scrollIntoView({
            behavior: "smooth"
        });
}


function orderWhatsApp() {

    if (cart.length === 0) {

        alert("Please add a product first.");

        return;
    }

    const name =
        document.getElementById("name").value;

    const phone =
        document.getElementById("phone").value;

    const address =
        document.getElementById("address").value;


    if (!name || !phone || !address) {

        alert("Please enter your delivery details.");

        return;
    }


       let message =
    "🎀 NEW ORDER - DAINTY DARLING%0A%0A";

    message +=
        "Name: " + name + "%0A";

    message +=
        "Phone: " + phone + "%0A";

    message +=
        "Address: " + address + "%0A%0A";


    message += "🛍️ Products:%0A";


    let total = 0;


    cart.forEach(item => {

        message +=
            "• " +
            item.name +
            " - ₹" +
            item.price +
            "%0A";

        total += item.price;
    });


    message +=
        "%0A💰 Total: ₹" +
        total;


    /*
      IMPORTANT:
      Replace 919769930410
      with your WhatsApp number.

      Example:
      Indian number 919769930410
      becomes:

      919769930410
    */

    const myNumber =
        "919769930410";


    window.open(
        "https://wa.me/" +
        myNumber +
        "?text=" +
        message,

        "_blank"
    );
}
