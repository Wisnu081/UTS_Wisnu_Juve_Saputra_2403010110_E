// ===== Menu hamburger =====
var wisnu_tombolMenu = document.getElementById("wisnu_tombol_menu");
var wisnu_menu = document.getElementById("wisnu_menu");

if (wisnu_tombolMenu) {
  wisnu_tombolMenu.addEventListener("click", function () {
    wisnu_menu.classList.toggle("wisnu_buka");
  });
}

// ===== Tombol kembali ke atas =====
var wisnu_keAtas = document.getElementById("wisnu_ke_atas");

window.addEventListener("scroll", function () {
  wisnu_keAtas.style.display = window.scrollY > 300 ? "block" : "none";
});

wisnu_keAtas.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== Filter produk (produk.html) =====
var wisnu_tombolFilter = document.querySelectorAll(".wisnu_filter_btn");
var wisnu_itemProduk = document.querySelectorAll(".wisnu_item");

wisnu_tombolFilter.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    wisnu_tombolFilter.forEach(function (t) { t.classList.remove("wisnu_aktif"); });
    tombol.classList.add("wisnu_aktif");

    var kategori = tombol.getAttribute("data-kategori");
    wisnu_itemProduk.forEach(function (item) {
      var cocok = kategori === "semua" || item.getAttribute("data-kategori") === kategori;
      item.style.display = cocok ? "block" : "none";
    });
  });
});

// ===== Lightbox galeri (galeri.html) =====
var wisnu_lightbox = document.getElementById("wisnu_lightbox");

if (wisnu_lightbox) {
  document.querySelectorAll(".wisnu_foto").forEach(function (foto) {
    foto.addEventListener("click", function () {
      document.getElementById("wisnu_lightbox_isi").innerHTML = foto.innerHTML;
      document.getElementById("wisnu_lightbox_teks").textContent = foto.getAttribute("data-teks");
      wisnu_lightbox.classList.add("wisnu_tampil");
    });
  });

  wisnu_lightbox.addEventListener("click", function () {
    wisnu_lightbox.classList.remove("wisnu_tampil");
  });
}

// ===== Akordeon FAQ (faq.html) =====
document.querySelectorAll(".wisnu_tanya").forEach(function (tanya) {
  tanya.addEventListener("click", function () {
    var jawab = tanya.nextElementSibling;
    var terbuka = tanya.classList.contains("wisnu_aktif");

    // tutup semua dulu
    document.querySelectorAll(".wisnu_tanya").forEach(function (t) {
      t.classList.remove("wisnu_aktif");
      t.nextElementSibling.style.maxHeight = null;
    });

    if (!terbuka) {
      tanya.classList.add("wisnu_aktif");
      jawab.style.maxHeight = jawab.scrollHeight + "px";
    }
  });
});

// ===== Validasi form kontak (kontak.html) =====
var wisnu_form = document.getElementById("wisnu_form_kontak");

if (wisnu_form) {
  wisnu_form.addEventListener("submit", function (e) {
    e.preventDefault();

    var nama = document.getElementById("wisnu_nama").value.trim();
    var email = document.getElementById("wisnu_email").value.trim();
    var pesan = document.getElementById("wisnu_pesan").value.trim();
    var valid = true;

    document.getElementById("wisnu_error_nama").textContent = "";
    document.getElementById("wisnu_error_email").textContent = "";
    document.getElementById("wisnu_error_pesan").textContent = "";
    document.getElementById("wisnu_sukses").textContent = "";

    if (nama === "") {
      document.getElementById("wisnu_error_nama").textContent = "Nama wajib diisi.";
      valid = false;
    }

    var polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
      document.getElementById("wisnu_error_email").textContent = "Email wajib diisi.";
      valid = false;
    } else if (!polaEmail.test(email)) {
      document.getElementById("wisnu_error_email").textContent = "Format email tidak valid.";
      valid = false;
    }

    if (pesan === "") {
      document.getElementById("wisnu_error_pesan").textContent = "Pesan wajib diisi.";
      valid = false;
    }

    if (valid) {
      document.getElementById("wisnu_sukses").textContent = "Terima kasih, " + nama + "! Pesanmu sudah terkirim.";
      wisnu_form.reset();
    }
  });
}
