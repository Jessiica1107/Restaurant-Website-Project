//slider arrow button
const sliderFrame = document.querySelector('.gallery-img');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

if (sliderFrame && prevBtn && nextBtn) {
    nextBtn.addEventListener('click', () => {
        const slideWidth = sliderFrame.clientWidth;
        sliderFrame.scrollLeft += slideWidth;
    });
    prevBtn.addEventListener('click', () => {
        const slideWidth = sliderFrame.clientWidth;
        sliderFrame.scrollLeft -= slideWidth;
    });
}

//shopping cart
let cart = [];

    const cartItemsList = document.getElementById('cart-items-list');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const clearCartBtn = document.getElementById('clear-cart-btn');
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    function updateCartUI() {
        if (!cartItemsList || !cartTotalPrice) return;
        
        cartItemsList.innerHTML = '';
        let currentTotal = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            currentTotal += itemTotal;

            const li = document.createElement('li');
            li.className = 'cart-item';
            li.innerHTML = `
                <div style="text-align: left;">
                    <strong>${item.name}</strong> <br>
                    <small>$${item.price.toFixed(2)} x ${item.quantity}</small>
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span>$${itemTotal.toFixed(2)}</span>
                    <button class="remove-item-btn" data-name="${item.name}" style="background: none; border: none; cursor: pointer;">❌</button>
                </div>
            `;
            cartItemsList.appendChild(li);
        });

        cartTotalPrice.textContent = `$${currentTotal.toFixed(2)}`;
        attachRemoveListeners();
    }

    function addItemToCart(name, price) {
        const existingItem = cart.find(item => item.name === name);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ name: name, price: parseFloat(price), quantity: 1 });
        }
        updateCartUI();
    }

    function attachRemoveListeners() {
        const removeButtons = document.querySelectorAll('.remove-item-btn');
        removeButtons.forEach(button => {
            button.addEventListener('click', () => {
                const name = button.getAttribute('data-name');
                cart = cart.filter(item => item.name !== name);
                updateCartUI();
            });
        });
    }

    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            cart = [];
            updateCartUI();
        });
    }

    // Attach click events to your food card buttons
    console.log(`Found ${addToCartButtons.length} "Add to Cart" buttons on this page.`);
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const name = button.getAttribute('data-name');
            const price = button.getAttribute('data-price');
            console.log(`Adding to cart: ${name} - $${price}`);
            addItemToCart(name, price);
        });
    });