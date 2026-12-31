
let products = [];

// ADD PRODUCT
function addProduct() {

    let name = document.getElementById("productName").value.trim();
    let priceInput = document.getElementById("price").value;
    let quantityInput = document.getElementById("quantity").value;

    let price = Number(priceInput);
    let quantity = Number(quantityInput);

    if (name === "" || priceInput === "" ||
        quantityInput === "" ||
        !Number.isFinite(price) || price <= 0 ||
        !Number.isInteger(quantity) || quantity <= 0) {

        alert("Please enter valid product details!");
        return;
    }

    products.push({
        name: name,
        price: price,
        quantity: quantity
    });

    displayProducts();
    calculateBill();

    document.getElementById("productName").value = "";
    document.getElementById("price").value = "";
    document.getElementById("quantity").value = "";
}

// DISPLAY PRODUCTS
function displayProducts() {

    let table = document.getElementById("productTable");

    table.innerHTML = "";

    products.forEach((product, index) => {

        let total = product.price * product.quantity;

        table.innerHTML += `
            <tr>
                <td>${escapeHTML(product.name)}</td>
                <td>₹${product.price.toFixed(2)}</td>
                <td>${product.quantity}</td>
                <td>₹${total.toFixed(2)}</td>
                <td>
                    <button onclick="removeProduct(${index})">
                        Remove
                    </button>
                </td>
            </tr>
        `;
    });
}

// REMOVE PRODUCT
function removeProduct(index) {

    products.splice(index, 1);

    displayProducts();
    calculateBill();
}

// HTML VALIDATION
function escapeHTML(value) {

    return value.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// BILL CALCULATION
function calculateBill() {

    let subtotal = 0;

    products.forEach(product => {
        subtotal += product.price * product.quantity;
    });

    let discount = subtotal * 0.05;

    let taxableAmount = subtotal - discount;

    let gst = taxableAmount * 0.18;

    let finalTotal = taxableAmount + gst;

    document.getElementById("subtotal").innerText =
        subtotal.toFixed(2);

    document.getElementById("discount").innerText =
        discount.toFixed(2);

    document.getElementById("gst").innerText =
        gst.toFixed(2);

    document.getElementById("finalTotal").innerText =
        finalTotal.toFixed(2);

    return {
        subtotal,
        discount,
        gst,
        finalTotal
    };
}

// GENERATE INVOICE
function generateBill() {

    let customer = document.getElementById("customerName").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let address = document.getElementById("address").value.trim();

    if (customer === "") {
        alert("Please enter customer name!");
        return;
    }

    if (products.length === 0) {
        alert("Please add products first!");
        return;
    }

    let bill = calculateBill();

    let rows = products.map(product => `
        <tr>
            <td>${escapeHTML(product.name)}</td>
            <td>₹${product.price.toFixed(2)}</td>
            <td>${product.quantity}</td>
            <td>₹${(product.price * product.quantity).toFixed(2)}</td>
        </tr>
    `).join("");

    let invoice = document.getElementById("invoice");

    invoice.innerHTML = `
        <h1>KG SMART STORE</h1>
        <h2>CUSTOMER INVOICE</h2>

        <hr>

        <p><b>Invoice Number:</b> INV-${Date.now()}</p>

        <p><b>Date:</b>
        ${new Date().toLocaleDateString("en-IN")}</p>

        <h3>Customer Details</h3>

        <p><b>Name:</b> ${escapeHTML(customer)}</p>
        <p><b>Phone:</b> ${escapeHTML(phone)}</p>
        <p><b>Address:</b> ${escapeHTML(address)}</p>

        <h3>Product Details</h3>

        <table border="1" width="100%" cellpadding="10">
            <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
            </tr>

            ${rows}
        </table>

        <h3>Subtotal: ₹${bill.subtotal.toFixed(2)}</h3>

        <h3>Discount (5%): ₹${bill.discount.toFixed(2)}</h3>

        <h3>GST (18%): ₹${bill.gst.toFixed(2)}</h3>

        <h2>Final Total: ₹${bill.finalTotal.toFixed(2)}</h2>

        <hr>

        <h3>Thank You For Shopping!</h3>
    `;

    invoice.style.display = "block";
    invoice.classList.add("show-invoice");

    alert("Invoice Generated Successfully!");
}

// DOWNLOAD / PRINT BILL
function printBill() {

    let invoice = document.getElementById("invoice");

    if (!invoice.classList.contains("show-invoice")) {
        alert("Please generate invoice first!");
        return;
    }

    window.print();
}
