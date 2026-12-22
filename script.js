// StudyShelf website settings and sample catalogue.
// Replace the sample products and prices with resources you actually offer.
const CONFIG = {
  instagramUrl: "https://www.instagram.com/studyyshelf.in/",
  telegramUrl: "https://t.me/studyyshelf_bot"
};

const products = [
  { id: 1, class: "10", title: "Science Revision Notes", description: "Concise chapter-wise revision material.", language: "English", price: "₹—" },
  { id: 2, class: "10", title: "Maths Practice Pack", description: "Topic-wise practice and revision sheets.", language: "English", price: "₹—" },
  { id: 3, class: "10", title: "Question Bank", description: "Practice questions for focused preparation.", language: "English + Hindi", price: "₹—" },
  { id: 4, class: "11", title: "Physics Formula Sheets", description: "Key formulas and quick revision points.", language: "English", price: "₹—" },
  { id: 5, class: "11", title: "Chemistry Revision Notes", description: "Clear notes for chapter-wise revision.", language: "English + Hindi", price: "₹—" },
  { id: 6, class: "11", title: "Maths Practice Pack", description: "Selected questions for regular practice.", language: "English", price: "₹—" }
];

let activeFilter = "all";
const grid = document.getElementById("product-grid");
const searchInput = document.getElementById("search");
const emptyState = document.getElementById("empty-state");

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const visible = products.filter(product => {
    const matchesClass = activeFilter === "all" || product.class === activeFilter;
    const matchesSearch = `${product.title} ${product.description} ${product.language}`.toLowerCase().includes(query);
    return matchesClass && matchesSearch;
  });

  grid.innerHTML = visible.map(product => `
    <article class="product-card">
      <div class="product-top"><span class="class-tag">CLASS ${product.class}</span><span class="language-tag">${product.language}</span></div>
      <h3>${product.title}</h3>
      <p>${product.description}</p>
      <div class="product-bottom"><span class="price">${product.price}</span><a class="order-link" href="${CONFIG.instagramUrl}" target="_blank" rel="noopener noreferrer">Enquire to order ↗</a></div>
    </article>
  `).join("");

  emptyState.hidden = visible.length !== 0;
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);
document.getElementById("instagram-link").href = CONFIG.instagramUrl;
document.getElementById("telegram-link").href = CONFIG.telegramUrl;
document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
