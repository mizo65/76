const products = {
    "12345678": { name: "إسبريسو", price: 15 },
    "87654321": { name: "لاتيه", price: 25 },
    "11223344": { name: "كابتشينو", price: 25 }
};

let cart = [];

function addItemToCart(barcode) {
    const product = products[barcode];
    if (product) {
        cart.push(product);
        updateCartUI();
    } else {
        alert("منتج غير معروف: " + barcode);
    }
}

function updateCartUI() {
    const cartItemsElement = document.getElementById("cart-items");
    const cartTotalElement = document.getElementById("cart-total");

    if (cart.length === 0) {
        cartItemsElement.innerHTML = "<p>السلة فارغة</p>";
        cartTotalElement.innerText = "0";
        return;
    }

    cartItemsElement.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
        const itemElement = document.createElement("div");
        itemElement.className = "cart-item";
        itemElement.innerHTML = `
            <span>${item.name}</span>
            <span>${item.price} ج.م</span>
            <button onclick="removeItem(${index})">إزالة</button>
        `;
        cartItemsElement.appendChild(itemElement);
        total += item.price;
    });

    cartTotalElement.innerText = total;
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function addItemManually(barcode) {
    addItemToCart(barcode);
}

function checkout() {
    if (cart.length === 0) {
        alert("السلة فارغة!");
        return;
    }
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    alert(`تمت عملية الشراء بنجاح! الإجمالي: ${total} ج.م. شكراً لزيارتكم.`);
    cart = [];
    updateCartUI();
}

// إعداد ماسح الباركود
function onScanSuccess(decodedText, decodedResult) {
    // decodedText يحتوي على الباركود الممسوح
    console.log(`Code scanned = ${decodedText}`, decodedResult);
    addItemToCart(decodedText);
}

function onScanFailure(error) {
    // يمكن تجاهل أخطاء المسح العابرة
}

let html5QrcodeScanner = new Html5QrcodeScanner(
    "reader",
    { fps: 10, qrbox: { width: 250, height: 250 } },
    /* verbose= */ false
);
html5QrcodeScanner.render(onScanSuccess, onScanFailure);
