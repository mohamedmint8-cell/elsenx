document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('navToggle');
  const languageBtn = document.getElementById('languageBtn');
  const cartBtn = document.getElementById('cartBtn');
  const cartCount = document.getElementById('cartCount');
  const cartItemsList = document.querySelector('.cart-items');
  const cartTotal = document.getElementById('cartTotal');
  const emptyCart = document.querySelector('.empty-cart');
  const checkoutForm = document.getElementById('checkoutForm');
  const drawer = document.getElementById('cartDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerClose = document.getElementById('drawerClose');
  const drawerItems = document.querySelector('.drawer-items');
  const drawerEmpty = document.querySelector('.drawer-empty');
  const drawerTotal = document.getElementById('drawerTotal');
  const drawerCheckout = document.getElementById('drawerCheckout');
  const textElements = document.querySelectorAll('[data-en]');
  const placeholderElements = document.querySelectorAll('[data-en-placeholder]');
  let locale = 'en';
  let cart = [];

  function updateCartDisplay() {
    cartItemsList.innerHTML = '';
    drawerItems.innerHTML = '';
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartTotal.textContent = `${total} EGP`;
    drawerTotal.textContent = `${total} EGP`;
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

    if (cart.length === 0) {
      emptyCart.style.display = 'block';
      drawerEmpty.hidden = false;
      drawerItems.style.display = 'none';
      return;
    }

    emptyCart.style.display = 'none';
    drawerEmpty.hidden = true;
    drawerItems.style.display = 'grid';

    cart.forEach(item => {
      const li = document.createElement('li');
      li.className = 'cart-item';
      li.innerHTML = `
        <span>${item.name} x${item.quantity}</span>
        <strong>${item.price * item.quantity} EGP</strong>
      `;
      cartItemsList.appendChild(li);

      const drawerItem = document.createElement('li');
      drawerItem.className = 'drawer-item';
      drawerItem.innerHTML = `
        <div class="drawer-item-name">
          <span>${item.name}</span>
          <strong>${item.price * item.quantity} EGP</strong>
        </div>
        <div class="drawer-item-quantity">
          <button class="qty-btn" type="button" data-action="decrease" data-product="${item.name}">-</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" type="button" data-action="increase" data-product="${item.name}">+</button>
        </div>
      `;
      drawerItems.appendChild(drawerItem);
    });
  }

  function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ name, price, quantity: 1 });
    }
    updateCartDisplay();
  }

  document.querySelectorAll('.add-cart').forEach(button => {
    button.addEventListener('click', () => {
      const name = button.dataset.product;
      const price = Number(button.dataset.price);
      addToCart(name, price);
      button.textContent = locale === 'ar' ? 'تم الإضافة' : 'Added';
      setTimeout(() => {
        button.textContent = locale === 'ar' ? button.dataset.ar : button.dataset.en;
      }, 1200);
    });
  });

  drawerItems.addEventListener('click', event => {
    const button = event.target.closest('.qty-btn');
    if (!button) return;
    const action = button.dataset.action;
    const name = button.dataset.product;
    const item = cart.find(entry => entry.name === name);
    if (!item) return;

    if (action === 'increase') {
      item.quantity += 1;
    } else if (action === 'decrease') {
      item.quantity -= 1;
    }

    if (item.quantity <= 0) {
      cart = cart.filter(entry => entry.name !== name);
    }

    updateCartDisplay();
  });

  function openCartDrawer() {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  drawerClose.addEventListener('click', closeCartDrawer);
  drawerBackdrop.addEventListener('click', closeCartDrawer);
  drawerCheckout.addEventListener('click', () => {
    closeCartDrawer();
    document.getElementById('checkout').scrollIntoView({ behavior: 'smooth' });
  });

  cartBtn.addEventListener('click', openCartDrawer);

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.contains('open');
    nav.classList.toggle('open', !isOpen);
    toggle.setAttribute('aria-expanded', String(!isOpen));
  });

  function switchLanguage(lang) {
    locale = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.style.direction = lang === 'ar' ? 'rtl' : 'ltr';

    textElements.forEach(el => {
      const text = lang === 'ar' ? el.dataset.ar : el.dataset.en;
      if (text) {
        el.innerText = text;
      }
    });

    placeholderElements.forEach(el => {
      const text = lang === 'ar' ? el.dataset.arPlaceholder : el.dataset.enPlaceholder;
      if (text) {
        el.placeholder = text;
      }
    });

    languageBtn.innerText = lang === 'ar' ? 'EN' : 'عربي';
  }

  languageBtn.addEventListener('click', () => {
    switchLanguage(locale === 'en' ? 'ar' : 'en');
  });

  checkoutForm.addEventListener('submit', event => {
    event.preventDefault();
    if (cart.length === 0) {
      alert(locale === 'ar' ? 'أضف منتجات أولاً إلى السلة.' : 'Please add items to the cart first.');
      return;
    }

    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const cashNumber = document.getElementById('vodafoneCash').value.trim();
    const website = document.getElementById('websiteAddress').value.trim() || 'https://elsnx.com';

    alert(`${locale === 'ar' ? 'تم تسجيل الطلب بنجاح!\n' : 'Order confirmed!\n'}${locale === 'ar' ? 'الاسم' : 'Name'}: ${name}\n${locale === 'ar' ? 'الهاتف' : 'Phone'}: ${phone}\n${locale === 'ar' ? 'فودافون كاش' : 'Vodafone Cash'}: ${cashNumber}\n${locale === 'ar' ? 'الموقع' : 'Website'}: ${website}`);
    cart = [];
    updateCartDisplay();
    checkoutForm.reset();
  });

  switchLanguage('en');
  updateCartDisplay();
});
