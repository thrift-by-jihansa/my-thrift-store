const products = [
  {
    name: "Wool Blue Croptop",
    price: 1500,
    size: "M",
    condition: "Very good",
    images: [
      "images/croptop.jpeg",
      "images/ct material.jpeg",
      "images/croptop manequin.jpg"
    ]
  },
  {
    name: "Black Summer Dress",
    price: 1500,
    size: "M",
    condition: "Very Good",
    images: [
      "images/dress.jpeg",
      "images/dress material.jpeg",
      "images/dress manequin.jpg"
    ]
  },
  {
    name: "Floral Patterned Jumpsuit",
    price: 1200,
    size: "M",
    condition: "Good",
    images: [
      "images/jumpsuit.jpeg",
      "images/js material.jpeg",
      "images/jumpsuit manequin.jpg"
    ]
  }
];

const waHost = ["wa", "me"].join(".");
const waBase = "https://" + waHost + "/94766141199";

const productContainer = document.getElementById("products");

products.forEach((product) => {
  let currentImageIndex = 0;
  const card = document.createElement("div");
  card.className = "product-card";

  const formattedPrice = `Rs. ${product.price.toLocaleString("en-LK")}`;
  const waText = encodeURIComponent(`Hi Rosette Archive! I'd like to order: ${product.name} (${formattedPrice})`);
  const waLink = `${waBase}?text=${waText}`;

  card.innerHTML = `
    <div class="product-placeholder">
      <img src="${product.images[0]}" alt="${product.name}" title="Click image to view next angle" style="cursor: pointer;">
    </div>
    <h3>${product.name}</h3>
    <p>${formattedPrice}</p>
    <p>Size: ${product.size}</p>
    <p>Condition: ${product.condition}</p>
    <a href="${waLink}" target="_blank" style="text-decoration: none;">
      <button type="button">Order on WhatsApp</button>
    </a>
  `;

  // Click the image to cycle through the 3 photos
  const imgElement = card.querySelector("img");
  imgElement.addEventListener("click", () => {
    currentImageIndex = (currentImageIndex + 1) % product.images.length;
    imgElement.src = product.images[currentImageIndex];
  });

  productContainer.appendChild(card);
});

