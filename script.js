document.addEventListener("DOMContentLoaded", function () {
  // 1. Tombol "Shop Now" di halaman home
  const shopNowBtn = document.getElementById("shopNowBtn");
  if (shopNowBtn) {
    shopNowBtn.addEventListener("click", () => {
      // pindah ke halaman produk
      window.location.href = "produk.html";
    });
  }

  // 2. Tombol "Add to Cart" di homepage (produk unggulan)
  const addToCartButtons = document.querySelectorAll(".addToCartBtn");
  addToCartButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const card = e.target.closest(".product-card");
      const pid = card.getAttribute("data-product-id");
      alert("Produk dengan ID " + pid + " ditambahkan ke keranjang!");
      
    });
  });

  // 3. Tombol "Lihat Detail" di halaman produk
  const viewDetailButtons = document.querySelectorAll(".viewDetailBtn");
  viewDetailButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const card = e.target.closest(".product-card");
      const pid = card.getAttribute("data-product-id");
      // untuk contoh, kita tampilkan alert
      alert("Menampilkan detail produk ID " + pid);
      // kamu bisa redirect ke halaman detail produk jika ada
    });
  });

  // 4. Tombol "Lebih Lanjut" di halaman tentang
  const moreInfoBtn = document.getElementById("moreInfoBtn");
  if (moreInfoBtn) {
    moreInfoBtn.addEventListener("click", () => {
      const extra = document.getElementById("extraInfo");
      if (extra.classList.contains("hidden")) {
        extra.classList.remove("hidden");
        moreInfoBtn.textContent = "Sembunyikan Info";
      } else {
        extra.classList.add("hidden");
        moreInfoBtn.textContent = "Lebih Lanjut";
      }
    });
  }

  // 5. Form kontak — submit event
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const name = formData.get("name");
      const email = formData.get("email");
      const message = formData.get("message");
      const msgDiv = document.getElementById("formMessage");
      msgDiv.textContent = `Terima kasih, ${name}! Pesan Anda telah dikirim.`;
      contactForm.reset();
    });
  }
});
