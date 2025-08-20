// Function to show only the selected category
function showCategory(categoryId) {
    // Hide all categories
    document.querySelectorAll('.category').forEach(section => {
        section.style.display = 'none';
    });
    
    // Show the selected category
    const targetSection = document.getElementById(categoryId);
    if (targetSection) {
        targetSection.style.display = 'block';
    }
}

// Handle category switching via nav links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        showCategory(targetId);
        
        // Update active link styling
        document.querySelectorAll('nav a').forEach(navLink => {
            navLink.classList.remove('active');
        });
        this.classList.add('active');
    });
});

// By default, show cosmetics section
document.addEventListener('DOMContentLoaded', () => {
    showCategory('cosmetics');
    document.querySelector('nav a[href="#cosmetics"]').classList.add('active');
});

/* ===== BUY NOW -> CONTACT MODAL LOGIC ===== */
let selectedProduct = "";

/**
 * Opens the modal and injects encoded links with default message:
 * "I want to order <Product Name>"
 */
let selectedProduct = "";

/** Open the contact modal and update links */
function openModal(productName) {
  selectedProduct = productName || "";

  const message = `I want to order ${selectedProduct}`;
  const encodedMsg = encodeURIComponent(message);

  // WhatsApp
  const waNumber = "23280605661";
  const waURL = `https://wa.me/${waNumber}?text=${encodedMsg}`;
  document.getElementById("whatsappLink").href = waURL;

  // Email
  const emailAddress = "ahmedsalamkanu661@gmail.com";
  const subject = encodeURIComponent("Order Request");
  const mailtoURL = `mailto:${emailAddress}?subject=${subject}&body=${encodedMsg}`;
  document.getElementById("emailLink").href = mailtoURL;

  // Netlify Order Form link (prefill product)
  const orderLink = `order_form.html?product=${encodeURIComponent(productName)}`;
  document.getElementById("orderNowLink").href = orderLink;

  // Show modal
  document.getElementById("contactModal").style.display = "flex";
}

/** Close the modal */
function closeModal() {
  document.getElementById("contactModal").style.display = "none";
}

// Close modal if clicking outside content
document.addEventListener("click", (e) => {
  const modal = document.getElementById("contactModal");
  if (!modal || modal.style.display !== "flex") return;
  const content = modal.querySelector(".modal-content");
  if (content && !content.contains(e.target)) closeModal();
});

// Close modal on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});
// Close modal if clicking outside content
document.addEventListener("click", (e) => {
  const modal = document.getElementById("contactModal");
  if (modal.style.display !== "flex") return;
  const content = modal.querySelector(".modal-content");
  if (!content.contains(e.target)) closeModal();
});

// Close modal on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});
function openModal(productName) {
  selectedProduct = productName;
  document.getElementById("contactModal").style.display = "flex";

  // WhatsApp & Email links
  document.getElementById("whatsappLink").href =
    "https://wa.me/23280605661?text=I%20want%20to%20order%20" + encodeURIComponent(productName);
  document.getElementById("emailLink").href =
    "mailto:ahmedsalamkanu661@gmail.com?subject=Order%20Request&body=I%20want%20to%20order%20" + encodeURIComponent(productName);

  // Save product to localStorage for form page
  localStorage.setItem("selectedItem", productName);
}
