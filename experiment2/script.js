// Roll number: 123TRY
// Lab: Node JS
// Experiment: 2
// Saved on: 1 Jan 2027, 10:53 pm

function register() {
  localStorage.setItem('email', document.getElementById('email').value);
  localStorage.setItem('password', document.getElementById('password').value);
  alert('Registration successful');
  location.href = 'login.html';
  return false;
}
function login() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  if (email === localStorage.getItem('email') && password === localStorage.getItem('password'))
    location.href = 'catalog.html';
  else
    alert('Wrong email or password');
  return false;
}
function addToCart(name, price) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push({ name, price });
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(name + ' added to cart');
}
function showCart() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  let text = '';
  let total = 0;
  for (const item of cart) {
    text += `<p>${item.name} - ₹${item.price}</p>`;
    total += item.price;
  }
  document.getElementById('cart').innerHTML = text + `<h3>Total: ₹${total}</h3>`;
}
function clearCart() {
  localStorage.removeItem('cart');
  showCart();
}
