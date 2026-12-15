// UDAYA Bookstore: all page interactions are kept in this external file.

const books = [
  {
    id: 1,
    title: "మైదానం",
    englishTitle: "Maidanam",
    author: "చలం",
    description: "A thought-provoking Telugu literary classic.",
    price: 220,
    genre: "Romance",
    collection: "classic",
    image: "https://t.infibeam.com/img/book/7488847/c6/3f/chalam0033large.jpg.86cbfdc63f.999x375x375.jpg"
  },
  {
    id: 2,
    title: "కన్యాశుల్కం",
    englishTitle: "Kanyasulkam",
    author: "గురజాడ అప్పారావు",
    description: "A celebrated play and landmark of Telugu literature.",
    price: 280,
    genre: "Family",
    collection: "classic",
    image: "https://www.chirukaanuka.com/cdn/shop/products/Kanyasulkam_Telugu_Paperback_2017_1024x1024.jpg?v=1527556143"
  },
  {
    id: 3,
    title: "బారిస్టర్ పార్వతీశం",
    englishTitle: "Barrister Parvateesam",
    author: "మొక్కపాటి నరసింహ శాస్త్రి",
    description: "A much-loved humorous Telugu novel.",
    price: 250,
    genre: "Mystery",
    collection: "classic",
    image: "https://t.infibeam.com/img/book/7488847/62/18/scan0099.jpg.b675876218.999x600x550.jpg"
  },
  {
    id: 4,
    title: "అమరావతి కథలు",
    englishTitle: "Amaravati Kathalu",
    author: "సత్యం శంకరమంచి",
    description: "Memorable stories rooted in everyday life.",
    price: 190,
    genre: "Family",
    collection: "favourite",
    image: "https://www.telugubooks.in/cdn/shop/files/Amaravathi_Kathalu-i-NBH0501691966_1024x1024.jpg?v=1723272304"
  },
  {
    id: 5,
    title: "వేయి పడగలు",
    englishTitle: "Veyi Padagalu",
    author: "విశ్వనాథ సత్యనారాయణ",
    description: "An influential and richly layered Telugu novel.",
    price: 320,
    genre: "Philosophy",
    collection: "favourite",
    image: "https://www.statusbuzz.in/wp-content/uploads/2023/07/Veyi-Padagalu-652x1024.jpg"
  },
  {
    id: 6,
    title: "చివరకు మిగిలేది",
    englishTitle: "Chivaraku Migiledi",
    author: "బుచ్చిబాబు",
    description: "A reflective novel about life and relationships.",
    price: 240,
    genre: "Philosophy",
    collection: "favourite",
    image: "https://cdn.shopify.com/s/files/1/0270/2981/products/Chivaraku_Migiledi_Telugu_Paperback_2012_grande.jpg?v=1527556074"
  }
];

const classicContainer = document.getElementById("classic-books");
const favouriteContainer = document.getElementById("favourite-books");
const cartCountElement = document.getElementById("cart-count");
const cartMessage = document.getElementById("cart-message");
const searchInput = document.getElementById("book-search");

let cartCount = 0;
let activeGenre = "All";
let searchTerm = "";

// Create each book card using DOM methods.
function createBookCard(book) {
  const article = document.createElement("article");
  article.className = "book-card";
  article.dataset.genre = book.genre;
  article.dataset.title = `${book.title} ${book.englishTitle} ${book.author}`.toLowerCase();

  const cover = document.createElement("div");
  cover.className = "book-cover";
  const coverImage = document.createElement("img");
  coverImage.src = book.image;
  coverImage.alt = `${book.title} Telugu novel display image`;
  coverImage.loading = "lazy";

  const coverTitle = document.createElement("span");
  coverTitle.textContent = book.title;
  cover.append(coverImage, coverTitle);

  const info = document.createElement("div");
  info.className = "book-info";

  const title = document.createElement("h3");
  title.textContent = book.title;

  const description = document.createElement("p");
  description.textContent = `${book.author} · ${book.description}`;

  const bottom = document.createElement("div");
  bottom.className = "book-bottom";

  const price = document.createElement("span");
  price.className = "book-price";
  price.textContent = `₹${book.price}`;

  const addButton = document.createElement("button");
  addButton.className = "add-button";
  addButton.type = "button";
  addButton.textContent = "Add to Cart";
  addButton.addEventListener("click", () => addToCart(book));

  bottom.append(price, addButton);
  info.append(title, description, bottom);
  article.append(cover, info);
  return article;
}

// Generate the two collections from the books array.
function renderBooks() {
  classicContainer.replaceChildren();
  favouriteContainer.replaceChildren();

  const visibleBooks = books.filter((book) => {
    const matchesGenre = activeGenre === "All" || book.genre === activeGenre;
    const searchableText = `${book.title} ${book.englishTitle} ${book.author}`.toLowerCase();
    const matchesSearch = searchableText.includes(searchTerm);
    return matchesGenre && matchesSearch;
  });

  const classics = visibleBooks.filter((book) => book.collection === "classic");
  const favourites = visibleBooks.filter((book) => book.collection === "favourite");

  showBooksOrMessage(classicContainer, classics);
  showBooksOrMessage(favouriteContainer, favourites);
}

function showBooksOrMessage(container, list) {
  if (list.length === 0) {
    const message = document.createElement("p");
    message.className = "no-results";
    message.textContent = "No matching books here. Try another search or genre.";
    container.appendChild(message);
    return;
  }

  // A loop creates one card for every book in the selected list.
  list.forEach((book) => container.appendChild(createBookCard(book)));
}

function addToCart(book) {
  cartCount += 1;
  cartCountElement.textContent = cartCount;
  cartMessage.textContent = `${book.title} added to your cart.`;
  cartMessage.classList.add("show");
  window.setTimeout(() => cartMessage.classList.remove("show"), 2200);
}

// Time-based greeting in the hero section.
function setGreeting() {
  const hour = new Date().getHours();
  let greeting = "Welcome to UDAYA";
  if (hour < 12) {
    greeting = "Good morning, reader";
  } else if (hour < 17) {
    greeting = "Good afternoon, reader";
  } else {
    greeting = "Good evening, reader";
  }
  document.getElementById("greeting").textContent = greeting;
}

// Insert the current year automatically.
document.getElementById("current-year").textContent = new Date().getFullYear();

// Light and dark theme toggle.
document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Search books by Telugu title, English title or author.
searchInput.addEventListener("input", (event) => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderBooks();
});

// Filter the collection when a genre is selected.
document.querySelectorAll(".genre-card").forEach((button) => {
  button.addEventListener("click", () => {
    const selectedGenre = button.dataset.genre;
    activeGenre = activeGenre === selectedGenre ? "All" : selectedGenre;

    document.querySelectorAll(".genre-card").forEach((card) => {
      card.classList.toggle("active", card.dataset.genre === activeGenre);
    });

    document.getElementById("filter-note").textContent =
      activeGenre === "All"
        ? "Showing all books. Choose a genre to filter again."
        : `Showing ${activeGenre} books. Select the genre again to clear the filter.`;

    document.getElementById("classics").scrollIntoView({ behavior: "smooth" });
    renderBooks();
  });
});

// Validate the enquiry form and show messages on the page.
document.getElementById("enquiry-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("customer-name").value.trim();
  const email = document.getElementById("customer-email").value.trim();
  const message = document.getElementById("customer-message").value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let isValid = true;

  document.getElementById("name-error").textContent = "";
  document.getElementById("email-error").textContent = "";
  document.getElementById("message-error").textContent = "";
  document.getElementById("form-status").textContent = "";

  if (name.length < 3) {
    document.getElementById("name-error").textContent = "Please enter at least 3 characters.";
    isValid = false;
  }
  if (!emailPattern.test(email)) {
    document.getElementById("email-error").textContent = "Please enter a valid email address.";
    isValid = false;
  }
  if (message.length < 10) {
    document.getElementById("message-error").textContent = "Please enter at least 10 characters.";
    isValid = false;
  }

  if (isValid) {
    document.getElementById("form-status").textContent =
      `Thank you, ${name}! Your demo enquiry is ready. No message was sent.`;
    event.target.reset();
  }
});

// Ask for confirmation before opening external social links.
document.querySelectorAll(".external-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    const shouldContinue = window.confirm("Open UDAYA's social media link?");
    if (!shouldContinue) {
      event.preventDefault();
    }
  });
});

// Back-to-top button appears after scrolling 300 pixels.
const backToTopButton = document.getElementById("back-to-top");
window.addEventListener("scroll", () => {
  backToTopButton.classList.toggle("show", window.scrollY > 300);
});
backToTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Mobile navigation menu.
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Initial page setup.
setGreeting();
renderBooks();
window.alert("Welcome to UDAYA — a little world of Telugu novels!");
