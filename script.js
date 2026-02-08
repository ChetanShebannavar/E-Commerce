document.querySelectorAll('.add-to-cart').forEach(function(button) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const product = this.closest('.pro');
            const productName = product.querySelector('.des h5').innerText;
            alert(`✅ "${productName}" has been added to your cart!`);
        });
        });
    
    const cartItems = [];

    document.querySelectorAll('.add-to-cart').forEach(function(button) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const product = this.closest('.pro');
            const productName = product.querySelector('.des h5').innerText;
            const productPriceText = product.querySelector('.des h4').innerText;
            const productPrice = parseInt(productPriceText.replace(/\D/g, ''));

            cartItems.push({
                name: productName,
                price: productPrice
            });

            alert(`✅ "${productName}" has been added to your cart!`);
        });
    });

    document.getElementById('header-cart-btn').addEventListener('click', function(e) {
        e.preventDefault();
        const cartPopup = document.getElementById('cart-popup');
        const cartList = document.getElementById('cart-items-list');
        cartList.innerHTML = "";

        if (cartItems.length === 0) {
            cartList.innerHTML = "<li>Your cart is empty.</li>";
        } else {
            let total = 0;
            cartItems.forEach(item => {
                total += item.price;
                const li = document.createElement('li');
                li.innerHTML = `<strong>${item.name}</strong><br>Price: ₹${item.price}`;
                cartList.appendChild(li);
            });

            const totalElement = document.createElement('li');
            totalElement.style.borderTop = "1px solid #ccc"; 
            totalElement.style.paddingTop = "10px";
            totalElement.innerHTML = `<strong>Total:</strong> ₹${total}`;
            cartList.appendChild(totalElement);
        }

        cartPopup.style.display = 'block';
    });

    function closeCart() {
        document.getElementById('cart-popup').style.display = 'none';
    }