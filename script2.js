document.addEventListener("DOMContentLoaded", function () {
  // Thumbnail click — mengganti gambar utama
  const mainImage = document.getElementById("mainImage");
  const thumbs = document.querySelectorAll(".thumb");

  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", function () {
      const newSrc = thumb.src;
      mainImage.src = newSrc;
    });
  });

  // Form submit — simulasi “Add to Cart”
  const form = document.getElementById("productForm");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const cutting = document.getElementById("cutting").value;
    const size = document.getElementById("size").value;
    const quantity = document.getElementById("quantity").value;

    alert(
      `Ditambahkan ke keranjang:\n` +
        `Produk: ASAKURA KM‑106\n` +
        `Cutting: ${cutting}\n` +
        `Size: ${size}\n` +
        `Quantity: ${quantity}`
    );
  });
});
