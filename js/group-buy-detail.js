var CART_KEY = 'crowdcart_cart';
var POSTNL_SHIPPING_EUR = 6.75;
window.CROWDCART_POSTNL_SHIPPING_EUR = POSTNL_SHIPPING_EUR;

function _tCart(key, vars) {
  if (typeof window.CrowdcartI18n !== 'undefined' && window.CrowdcartI18n.t) {
    return window.CrowdcartI18n.t(key, vars);
  }
  return key;
}

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch (e) { return []; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(product) {
  var cart = getCart();
  var existing = null;
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === product.id) { existing = cart[i]; break; }
  }
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
  }
  saveCart(cart);
  return cart;
}

function updateCartQty(productId, delta) {
  var cart = getCart();
  var newCart = [];
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === productId) {
      cart[i].quantity += delta;
      if (cart[i].quantity > 0) newCart.push(cart[i]);
    } else {
      newCart.push(cart[i]);
    }
  }
  saveCart(newCart);
  return newCart;
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
}

function getCartSubtotal(cart) {
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].quantity;
  }
  return total;
}

function getCartShipping(cart) {
  return cart.length > 0 ? POSTNL_SHIPPING_EUR : 0;
}

function getCartTotal(cart) {
  return getCartSubtotal(cart) + getCartShipping(cart);
}

function renderCartSection(cart, onUpdate, groupBuyLocked) {
  var container = document.getElementById('cartItems');
  var subtotalEl = document.getElementById('cartSubtotal');
  var shippingEl = document.getElementById('cartShipping');
  var shippingRow = document.getElementById('cartShippingRow');
  var summaryEl = document.getElementById('cartSummary');
  var totalEl = document.getElementById('cartTotal');
  var countEl = document.getElementById('cartCount');
  var placeBtn = document.getElementById('placeOrderBtn');
  var emptyEl = document.getElementById('cartEmpty');
  if (!container) return;

  var locked = !!groupBuyLocked;

  var itemCount = 0;
  for (var i = 0; i < cart.length; i++) itemCount += cart[i].quantity;
  countEl.textContent = itemCount + ' ' + (itemCount === 1 ? _tCart('gb_detail.item') : _tCart('gb_detail.items'));

  if (cart.length === 0) {
    container.innerHTML = '';
    emptyEl.style.display = 'block';
    if (subtotalEl) subtotalEl.textContent = formatEur(0);
    if (shippingEl) shippingEl.textContent = formatEur(0);
    if (shippingRow) shippingRow.hidden = true;
    if (summaryEl) summaryEl.hidden = true;
    totalEl.textContent = formatEur(0);
    placeBtn.disabled = true;
    return;
  }

  emptyEl.style.display = 'none';
  placeBtn.disabled = locked;
  var html = '';
  for (var j = 0; j < cart.length; j++) {
    var item = cart[j];
    var qtyBtns = locked
      ? '<span class="cart-item-qty cart-item-qty--locked">' + item.quantity + '</span>'
      : '<div class="cart-item-qty">' +
          '<button type="button" data-id="' + item.id + '" data-delta="-1">&minus;</button>' +
          '<span>' + item.quantity + '</span>' +
          '<button type="button" data-id="' + item.id + '" data-delta="1">+</button>' +
        '</div>';
    html += '<div class="cart-item">' +
      '<div class="cart-item-info">' +
        '<div class="cart-item-name">' + escapeHtml(item.name) + '</div>' +
        '<div class="cart-item-price">' + formatEur(item.price) + ' ' + escapeHtml(_tCart('gb_detail.each')) + '</div>' +
      '</div>' +
      qtyBtns +
    '</div>';
  }
  container.innerHTML = html;
  if (subtotalEl) subtotalEl.textContent = formatEur(getCartSubtotal(cart));
  if (shippingEl) shippingEl.textContent = formatEur(getCartShipping(cart));
  if (shippingRow) shippingRow.hidden = false;
  if (summaryEl) summaryEl.hidden = false;
  totalEl.textContent = formatEur(getCartTotal(cart));

  if (!locked) {
    var buttons = container.querySelectorAll('button[data-delta]');
    for (var k = 0; k < buttons.length; k++) {
      buttons[k].addEventListener('click', function () {
        var newCart = updateCartQty(this.getAttribute('data-id'), parseInt(this.getAttribute('data-delta')));
        onUpdate(newCart);
      });
    }
  }
}

function renderProductCard(product, groupBuyLocked) {
  var locked = !!groupBuyLocked;
  var imgHtml = product.image_url
    ? '<img class="product-img" src="' + product.image_url + '" alt="' + escapeHtml(product.name) + '">'
    : '<div class="product-img-placeholder">&#128230;</div>';

  var encProduct = encodeURIComponent(JSON.stringify({ id: product.id, name: product.name, price: product.price }));

  var addBtn = locked
    ? '<button type="button" class="btn-add btn-add--locked" disabled>' + escapeHtml(_tCart('gb_detail.add_locked')) + '</button>'
    : '<button type="button" class="btn-add" data-product="' + encProduct + '">' + escapeHtml(_tCart('gb_detail.add')) + '</button>';

  return '<div class="product-card' + (locked ? ' product-card--locked' : '') + '">' +
    imgHtml +
    '<div class="product-info">' +
      '<div class="product-name">' + escapeHtml(product.name) + '</div>' +
      (product.description ? '<div class="product-desc">' + escapeHtml(product.description) + '</div>' : '') +
      '<div class="product-bottom">' +
        '<span class="product-price">' + formatEur(product.price) + '</span>' +
        addBtn +
      '</div>' +
    '</div>' +
  '</div>';
}
