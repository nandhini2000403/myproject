let cartCount = 0;

document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    cartCount++;
    document.getElementById("cart-count").textContent = cartCount;
    alert("✅ Item added to cart!");
  });
});

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const responseMsg = document.getElementById("responseMsg");

  if (name && email && message) {
    responseMsg.textContent = "✅ Message sent successfully!";
    responseMsg.style.color = "green";
    this.reset();
  } else {
    responseMsg.textContent = "❌ Please fill all fields.";
    responseMsg.style.color = "red";
  }
});
