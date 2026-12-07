/* =====================================
   SHOPPING CART STORAGE
===================================== */

let cart = JSON.parse(localStorage.getItem("shoppingCart")) || [];

let totalSales = Number(localStorage.getItem("totalSales")) || 0;

let comments = JSON.parse(localStorage.getItem("customerComments")) || [];


/* =====================================
   SAVE SHOPPING CART
===================================== */

function saveCart() {
    localStorage.setItem("shoppingCart", JSON.stringify(cart));
}


/* =====================================
   HIDE ALL PAGES
===================================== */

function hideAllPages() {

    const pages = [
        "loginPage",
        "registerPage",
        "forgotPasswordPage",
        "mainSystem"
    ];

    pages.forEach(id => {

        const page = document.getElementById(id);

        if (page) {
            page.style.display = "none";
        }

    });

}


/* =====================================
   OPEN MAIN SHOPPING SYSTEM
===================================== */

function openMainSystem() {

    hideAllPages();

    const mainSystem = document.getElementById("mainSystem");

    if (mainSystem) {
        mainSystem.style.display = "block";
    }

    showSection("dashboard");

    updateCart();

    updateDashboard();

    loadProfile();

}


/* =====================================
   SHOW SECTIONS
===================================== */

function showSection(sectionId) {

    const sections = document.querySelectorAll(".section");

    sections.forEach(section => {
        section.classList.remove("active");
    });

    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        selectedSection.classList.add("active");
    }

}


/* =====================================
   ADD PRODUCT TO CART
===================================== */

function addCart(name, price) {

    const existingProduct = cart.find(
        item => item.name === name
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            name: name,
            price: Number(price),
            quantity: 1
        });

    }

    saveCart();

    updateCart();

    alert(name + " added to your cart!");

}


/* =====================================
   UPDATE SHOPPING CART
===================================== */

function updateCart() {

    const cartItems = document.getElementById("cartItems");

    const cartCount = document.getElementById("cartCount");

    const cartTotal = document.getElementById("cartTotal");

    if (!cartItems || !cartCount || !cartTotal) {
        return;
    }

    cartItems.innerHTML = "";

    let total = 0;

    let itemCount = 0;

    if (cart.length === 0) {

        cartItems.textContent = "Your cart is empty.";

    } else {

        cart.forEach((item, index) => {

            const subtotal = item.price * item.quantity;

            total += subtotal;

            itemCount += item.quantity;

            const productDiv = document.createElement("div");

            productDiv.style.padding = "12px";
            productDiv.style.marginBottom = "10px";
            productDiv.style.background = "#f1f5f9";
            productDiv.style.borderRadius = "8px";

            const productName = document.createElement("h3");

            productName.textContent = item.name;

            const productDetails = document.createElement("p");

            productDetails.textContent =
                "₱" + item.price.toLocaleString("en-PH") +
                " x " + item.quantity +
                " = ₱" + subtotal.toLocaleString("en-PH");

            // DECREASE BUTTON

            const decreaseButton = document.createElement("button");

            decreaseButton.textContent = "-";

            decreaseButton.style.margin = "5px";

            decreaseButton.addEventListener("click", function() {
                changeQuantity(index, -1);
            });

            // QUANTITY

            const quantityText = document.createElement("span");

            quantityText.textContent = " " + item.quantity + " ";

            // INCREASE BUTTON

            const increaseButton = document.createElement("button");

            increaseButton.textContent = "+";

            increaseButton.style.margin = "5px";

            increaseButton.addEventListener("click", function() {
                changeQuantity(index, 1);
            });

            // REMOVE BUTTON

            const removeButton = document.createElement("button");

            removeButton.textContent = "Remove";

            removeButton.style.background = "#ef4444";

            removeButton.style.margin = "5px";

            removeButton.addEventListener("click", function() {
                removeItem(index);
            });

            productDiv.appendChild(productName);

            productDiv.appendChild(productDetails);

            productDiv.appendChild(decreaseButton);

            productDiv.appendChild(quantityText);

            productDiv.appendChild(increaseButton);

            productDiv.appendChild(removeButton);

            cartItems.appendChild(productDiv);

        });

    }

    cartCount.textContent = itemCount;

    cartTotal.textContent = "₱" + total.toLocaleString("en-PH");

}


/* =====================================
   CHANGE PRODUCT QUANTITY
===================================== */

function changeQuantity(index, amount) {

    if (!cart[index]) {
        return;
    }

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();

    updateCart();

}


/* =====================================
   REMOVE ITEM FROM CART
===================================== */

function removeItem(index) {

    if (index < 0 || index >= cart.length) {
        return;
    }

    const confirmRemove = confirm(
        "Are you sure you want to remove this product?"
    );

    if (!confirmRemove) {
        return;
    }

    cart.splice(index, 1);

    saveCart();

    updateCart();

}


/* =====================================
   CLEAR SHOPPING CART
===================================== */

function clearCart() {

    if (cart.length === 0) {

        alert("Your cart is already empty!");

        return;
    }

    const confirmClear = confirm(
        "Are you sure you want to clear your cart?"
    );

    if (!confirmClear) {
        return;
    }

    cart = [];

    saveCart();

    updateCart();

    alert("Shopping cart cleared!");

}


/* =====================================
   CHECKOUT
===================================== */

function checkout() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

        return;
    }

    const paymentElement = document.getElementById("paymentMethod");

    if (!paymentElement) {

        alert("Payment method selection is missing from your HTML!");

        return;
    }

    const paymentMethod = paymentElement.value;

    if (!paymentMethod) {

        alert("Please select a payment method!");

        return;
    }

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
    });

    const confirmOrder = confirm(
        "ORDER SUMMARY\n\n" +
        "Total Amount: ₱" + total.toLocaleString("en-PH") +
        "\nPayment Method: " + paymentMethod +
        "\n\nConfirm your order?"
    );

    if (!confirmOrder) {
        return;
    }

    totalSales += total;

    localStorage.setItem("totalSales", totalSales);

    cart = [];

    saveCart();

    updateCart();

    updateDashboard();

    paymentElement.value = "";

    const paymentDetails = document.getElementById("paymentDetails");

    if (paymentDetails) {
        paymentDetails.textContent = "";
    }

    alert(
        "ORDER PLACED SUCCESSFULLY!\n\n" +
        "Payment: " + paymentMethod +
        "\nTotal: ₱" + total.toLocaleString("en-PH") +
        "\n\nThank you for shopping!"
    );

}


/* =====================================
   UPDATE DASHBOARD
===================================== */

function updateDashboard() {

    const productCount = document.getElementById("productCount");

    const sales = document.getElementById("sales");

    if (productCount) {
        productCount.textContent = "6";
    }

    if (sales) {
        sales.textContent =
            "₱" + totalSales.toLocaleString("en-PH");
    }

}


/* =====================================
   ADD CUSTOMER COMMENT
===================================== */

function addComment() {

    const customerNameElement =
        document.getElementById("customerName");

    const customerCommentElement =
        document.getElementById("customerComment");

    if (!customerNameElement || !customerCommentElement) {
        return;
    }

    const customerName = customerNameElement.value.trim();

    const customerComment = customerCommentElement.value.trim();

    if (!customerName || !customerComment) {

        alert("Please enter your name and comment!");

        return;
    }

    const newComment = {

        name: customerName,

        message: customerComment,

        date: new Date().toLocaleDateString()

    };

    comments.push(newComment);

    localStorage.setItem(
        "customerComments",
        JSON.stringify(comments)
    );

    customerNameElement.value = "";

    customerCommentElement.value = "";

    displayComments();

    alert("Thank you for your feedback!");

}


/* =====================================
   PAYMENT METHOD
===================================== */

function setupPaymentMethod() {

    const paymentMethod =
        document.getElementById("paymentMethod");

    const details =
        document.getElementById("paymentDetails");

    if (!paymentMethod || !details) {
        return;
    }

    paymentMethod.addEventListener("change", function() {

        const method = this.value;

        if (method === "GCash") {

            details.textContent =
                "You selected GCash. Follow the store's payment instructions.";

        } else if (method === "Maya") {

            details.textContent =
                "You selected Maya. Follow the store's payment instructions.";

        } else if (method === "Cash on Delivery") {

            details.textContent =
                "You will pay in cash when your order is delivered.";

        } else if (method === "Credit/Debit Card") {

            details.textContent =
                "Card processing is not available in this demo.";

        } else {

            details.textContent = "";

        }

    });

}


/* =====================================
   DISPLAY CUSTOMER COMMENTS
===================================== */

function displayComments() {

    const commentList = document.getElementById("commentList");

    if (!commentList) {
        return;
    }

    commentList.innerHTML = "";

    if (comments.length === 0) {

        commentList.textContent = "No customer comments yet.";

        return;
    }

    comments.forEach(comment => {

        const commentDiv = document.createElement("div");

        const name = document.createElement("h4");

        name.textContent = comment.name;

        const message = document.createElement("p");

        message.textContent = comment.message;

        const date = document.createElement("small");

        date.textContent = comment.date;

        commentDiv.appendChild(name);

        commentDiv.appendChild(message);

        commentDiv.appendChild(date);

        commentList.appendChild(commentDiv);

    });

}


/* =====================================
   LOGIN CONFIRMATION MODAL
===================================== */

function showConfirm(message) {

    const modal = document.createElement("div");

    modal.className = "confirm-overlay";

    const box = document.createElement("div");

    box.className = "confirm-box";

    const heading = document.createElement("h2");

    heading.textContent = "Welcome!";

    const messageText = document.createElement("p");

    messageText.textContent = message;

    const question = document.createElement("p");

    question.textContent = "Do you want to continue?";

    const buttons = document.createElement("div");

    buttons.className = "confirm-buttons";

    const okayButton = document.createElement("button");

    okayButton.id = "okayBtn";

    okayButton.textContent = "OKAY";

    const cancelButton = document.createElement("button");

    cancelButton.id = "cancelBtn";

    cancelButton.textContent = "CANCEL";

    buttons.appendChild(okayButton);

    buttons.appendChild(cancelButton);

    box.appendChild(heading);

    box.appendChild(messageText);

    box.appendChild(question);

    box.appendChild(buttons);

    modal.appendChild(box);

    document.body.appendChild(modal);

    // OKAY BUTTON

    okayButton.onclick = function() {

        modal.remove();

        openMainSystem();

    };

    // CANCEL BUTTON

    cancelButton.onclick = function() {

        modal.remove();

        hideAllPages();

        const loginPage = document.getElementById("loginPage");

        if (loginPage) {
            loginPage.style.display = "flex";
        }

    };

}


/* =====================================
   USER PROFILE
===================================== */

// OPEN PROFILE PAGE

function showProfile() {
    showSection("profile");
    loadProfile();
}


// LOAD PROFILE INFORMATION

function loadProfile() {

    const fields = {
        profileName: "profileName",
        profileUsername: "profileUsername",
        profileAddress: "profileAddress",
        profileEmail: "profileEmail",
        profilePhone: "profilePhone"
    };

    Object.keys(fields).forEach(function(id) {

        const element = document.getElementById(id);

        if (element) {
            element.value =
                localStorage.getItem(fields[id]) || "";
        }

    });

    loadHeaderProfile();
}


// SAVE PROFILE INFORMATION

function saveProfile() {

    const fields = [
        "profileName",
        "profileUsername",
        "profileAddress",
        "profileEmail",
        "profilePhone"
    ];

    for (const id of fields) {

        const element = document.getElementById(id);

        if (!element) {
            alert("Missing profile field: " + id);
            return;
        }

    }

    fields.forEach(function(id) {

        const element = document.getElementById(id);

        localStorage.setItem(
            id,
            element.value.trim()
        );

    });

    alert("Profile updated successfully!");

    loadHeaderProfile();

}


// UPLOAD PROFILE PICTURE

function setupProfileUpload() {

    const upload = document.getElementById("uploadProfile");

    if (!upload) return;

    upload.addEventListener("change", function() {

        const file = this.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {

            alert("Please select a valid image.");

            this.value = "";

            return;
        }

        // LIMIT IMAGE SIZE TO 2MB

        if (file.size > 2 * 1024 * 1024) {

            alert("Image is too large. Please select an image below 2MB.");

            this.value = "";

            return;
        }

        const reader = new FileReader();

        reader.onload = function(event) {

            const image = event.target.result;

            try {

                localStorage.setItem("profileImage", image);

                loadHeaderProfile();

                alert("Profile picture updated successfully!");

            } catch (error) {

                alert("Unable to save image. Please select a smaller image.");

            }

        };

        reader.readAsDataURL(file);

    });

}


// DISPLAY PROFILE PICTURE

function loadHeaderProfile() {

    const savedImage =
        localStorage.getItem("profileImage");

    const defaultImage = "default-avatar.png";

    const headerImage =
        document.getElementById("headerProfileImage");

    const profileImage =
        document.getElementById("profileImage");

    if (headerImage) {
        headerImage.src = savedImage || defaultImage;
    }

    if (profileImage) {
        profileImage.src = savedImage || defaultImage;
    }

}

/* =====================================
   CONNECT FUNCTIONS TO HTML
===================================== */

Object.assign(window, {

    openMainSystem,
    showSection,

    addCart,
    updateCart,
    changeQuantity,
    removeItem,
    clearCart,
    checkout,

    addComment,
    displayComments,

    showConfirm,

    loadProfile,
    saveProfile,
    loadHeaderProfile,
    setupProfileUpload

});

// Keep login/register functions available if
// they are defined in another part of your project.

[
    "login",
    "logout",
    "showLogin",
    "showRegister",
    "showForgotPassword",
    "register",
    "resetPassword"
].forEach(function(functionName) {

    if (typeof window[functionName] === "function") {
        // Already available in the browser.
    }

});


/* =====================================
   INITIALIZE SHOPPING SYSTEM
===================================== */

document.addEventListener("DOMContentLoaded", function() {

    // HIDE ALL PAGES

    hideAllPages();

    // SHOW LOGIN PAGE

    const loginPage = document.getElementById("loginPage");

    if (loginPage) {
        loginPage.style.display = "flex";
    }

    // INITIALIZE DASHBOARD

    updateDashboard();

    // INITIALIZE CART

    updateCart();

    // DISPLAY SAVED COMMENTS

    displayComments();

    // INITIALIZE PAYMENT METHOD

    setupPaymentMethod();

    // INITIALIZE USER PROFILE

    loadProfile();

    // INITIALIZE PROFILE UPLOAD

    setupProfileUpload();

});