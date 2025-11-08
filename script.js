// ==========================================================
// script.js - Menggabungkan semua fungsionalitas
// Login, Editor Tools, dan Drag & Drop
// ==========================================================

document.addEventListener("DOMContentLoaded", function () {
  // --- Fungsionalitas Halaman Login (index.html) ---
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const emailInput = loginForm.querySelector('input[type="email"]');
      const passwordInput = loginForm.querySelector('input[type="password"]');

      const email = emailInput.value;
      const password = passwordInput.value;

      if (!email || !password) {
        alert("Harap isi email dan kata sandi!");
      } else {
        alert("Login berhasil! Mengarahkan ke Dashboard.");
        window.location.href = "dashboard.html";
      }
    });
  }

  // --- Fungsionalitas Halaman Editor (editor.html) ---
  const canvas = document.getElementById("design-canvas");
  const sidebarButtons = document.querySelectorAll(".sidebar-panel button");

  // Variabel yang menyimpan elemen yang sedang aktif/dipilih
  let activeElement = null;

  if (canvas && sidebarButtons.length > 0) {
    // --- Logika Edit Teks (Membuat Teks dapat diubah dengan klik ganda) ---
    canvas.addEventListener("dblclick", function (e) {
      if (
        e.target.classList.contains("element") &&
        !e.target.querySelector("img")
      ) {
        const oldText = e.target.textContent.trim();
        const newText = prompt("Ubah teks:", oldText);

        if (newText !== null && newText.trim() !== "") {
          e.target.textContent = newText;
        }
      }
    });

    // 1. Fungsi untuk mengelola klik menu sidebar
    function handleSidebarClick(event) {
      const clickedButton = event.currentTarget;
      const toolAction = clickedButton.textContent.trim();

      sidebarButtons.forEach((btn) => {
        btn.classList.remove("active", "btn-warning");
        btn.classList.add("list-group-item-dark");
      });

      clickedButton.classList.add("active", "btn-warning");
      clickedButton.classList.remove("list-group-item-dark");

      console.log(`Tool Aktif: ${toolAction}`);

      // Panggil fungsi yang sesuai berdasarkan aksi
      switch (toolAction) {
        case "Tambah Teks":
          addTextElement(canvas);
          break;
        case "Tambah Gambar":
          addImageElement(canvas);
          break;
        case "Bentuk":
          addShape(canvas); // Fungsi Add Shape
          break;
        case "Warna":
          changeColor(); // PANGGIL FUNGSI CHANGE COLOR
          break;
        case "Unduh":
          downloadDesign();
          break;
      }
    }

    // 2. Fungsi untuk menambahkan elemen Teks ke Canvas
    function addTextElement(canvasArea) {
      const newText = document.createElement("div");
      newText.textContent = "Teks Baru!";
      newText.className = "element draggable";
      // ... (logika posisi acak dan style)
      const randomTop = Math.floor(
        Math.random() * (canvasArea.offsetHeight - 50)
      );
      const randomLeft = Math.floor(
        Math.random() * (canvasArea.offsetWidth - 150)
      );
      newText.style.cssText = `
                position: absolute; top: ${randomTop}px; left: ${randomLeft}px; 
                font-size: 30px; color: black; cursor: move; padding: 5px; 
                border: 2px dashed #007bff; background-color: rgba(255,255,255,0.7);
            `;
      canvasArea.appendChild(newText);
    }

    // 3. Fungsi untuk menambahkan elemen Gambar ke Canvas
    function addImageElement(canvasArea) {
      const newImageWrapper = document.createElement("div");
      const newImage = document.createElement("img");
      const imageUrl =
        "https://picsum.photos/150/150?random=" +
        Math.floor(Math.random() * 1000);
      newImage.src = imageUrl;
      newImage.alt = "Gambar baru";
      newImage.className = "img-fluid";
      newImageWrapper.appendChild(newImage);
      newImageWrapper.className = "element draggable";
      // ... (logika posisi acak dan style)
      const randomTop = Math.floor(
        Math.random() * (canvasArea.offsetHeight - 150)
      );
      const randomLeft = Math.floor(
        Math.random() * (canvasArea.offsetWidth - 150)
      );
      newImageWrapper.style.cssText = `
                position: absolute; top: ${randomTop}px; left: ${randomLeft}px; 
                width: 150px; height: 150px; cursor: move; border: 2px dashed red; 
                padding: 5px; overflow: hidden; background-color: rgba(255,255,255,0.7);
            `;
      canvasArea.appendChild(newImageWrapper);
    }

    // 4. Fungsi untuk menambahkan bentuk dasar (KOTAK) ke Canvas
    function addShape(canvasArea) {
      const newShape = document.createElement("div");
      newShape.className = "element draggable shape";
      const randomTop = Math.floor(
        Math.random() * (canvasArea.offsetHeight - 100)
      );
      const randomLeft = Math.floor(
        Math.random() * (canvasArea.offsetWidth - 100)
      );
      newShape.style.cssText = `
                position: absolute; top: ${randomTop}px; left: ${randomLeft}px; 
                width: 100px; height: 100px; background-color: #3498db; 
                border-radius: 5px; cursor: move; border: 2px dashed #fff;
            `;
      canvasArea.appendChild(newShape);
      console.log("Bentuk kotak baru ditambahkan.");
    }

    // 5. FUNGSI UNTUK MENGUBAH WARNA (BARU)
    function changeColor() {
      const selectedColor = prompt(
        "Masukkan kode warna (misal: #ffcc00, red, blue):"
      );

      if (selectedColor) {
        // Cek apakah ada elemen yang sedang aktif (dipilih melalui drag/drop)
        if (activeElement) {
          // Jika elemen aktif adalah teks/gambar, ubah background-nya
          activeElement.style.backgroundColor = selectedColor;
          alert(`Warna elemen diubah menjadi ${selectedColor}`);
        } else {
          // Jika tidak ada elemen yang dipilih, ubah warna latar belakang kanvas
          const canvasArea = document.getElementById("design-canvas");
          if (canvasArea) {
            canvasArea.style.backgroundColor = selectedColor;
            alert(
              `Warna latar belakang kanvas diubah menjadi ${selectedColor}`
            );
          }
        }
      }
    }

    // 6. Fungsi untuk simulasi unduh
    // 6. Fungsi untuk simulasi unduh
    function downloadDesign() {
      // 1. Menghapus border elemen agar tampilan lebih bersih saat di-capture
      const elements = document.querySelectorAll(".element");
      elements.forEach((el) => (el.style.border = "none"));

      // Memberi sedikit jeda waktu agar browser selesai merender perubahan
      setTimeout(() => {
        // 2. Menggunakan library html2canvas untuk menangkap tampilan kanvas
        html2canvas(document.getElementById("design-canvas"), {
          allowTaint: true,
          useCORS: true,
          scale: 2, // Tingkatkan skala untuk kualitas gambar yang lebih baik (2x)
        })
          .then(function (canvas) {
            // 3. Konversi gambar yang ditangkap ke format data URL (PNG)
            const image = canvas.toDataURL("image/png");

            // 4. Membuat elemen link sementara untuk memicu unduhan
            const link = document.createElement("a");
            link.href = image;
            link.download = "Mini_Canva_Design.png"; // Nama file unduhan

            // 5. Simulasikan klik pada link untuk memulai unduhan
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            alert("Desain Anda berhasil diunduh!");
          })
          .catch((err) => {
            console.error("Gagal mengunduh desain:", err);
            alert("Gagal mengunduh desain. Cek konsol browser.");
          })
          .finally(() => {
            // 6. Kembalikan border elemen setelah capture selesai
            elements.forEach((el) => {
              if (el.classList.contains("shape")) {
                el.style.border = "2px dashed #fff";
              } else if (el.querySelector("img")) {
                el.style.border = "2px dashed red";
              } else {
                el.style.border = "2px dashed #007bff";
              }
            });
          });
      }, 100); // Jeda 100ms
    }

    // Menambahkan Event Listener ke setiap tombol sidebar
    sidebarButtons.forEach((button) => {
      button.addEventListener("click", handleSidebarClick);
    });

    // --- Fitur Interaktif Tambahan: Drag and Drop Sederhana ---
    let initialX, initialY;
    let currentElementOffsetX, currentElementOffsetY;

    canvas.addEventListener("mousedown", dragStart, false);
    canvas.addEventListener("mouseup", dragEnd, false);
    document.addEventListener("mousemove", drag, false); // Gunakan document untuk gerakan yang lebih baik

    function dragStart(e) {
      if (e.target.closest(".element")) {
        activeElement = e.target.closest(".element");
        const canvasRect = canvas.getBoundingClientRect();

        // Dapatkan offset mouse relatif terhadap elemen yang diklik
        currentElementOffsetX =
          e.clientX - activeElement.getBoundingClientRect().left;
        currentElementOffsetY =
          e.clientY - activeElement.getBoundingClientRect().top;

        activeElement.style.zIndex = 1000;
        activeElement.style.cursor = "grabbing";
      } else {
        activeElement = null; // Penting: Reset jika mengklik di luar elemen
      }
    }

    function dragEnd() {
      if (activeElement !== null) {
        activeElement.style.zIndex = "";
        activeElement.style.cursor = "grab";
        // Tidak perlu reset activeElement di sini jika ingin tetap memilih elemen setelah drag
        // activeElement = null;
      }
    }

    function drag(e) {
      if (activeElement) {
        e.preventDefault();
        const canvasRect = canvas.getBoundingClientRect();

        let newX = e.clientX - canvasRect.left - currentElementOffsetX;
        let newY = e.clientY - canvasRect.top - currentElementOffsetY;

        // Batasan agar elemen tidak keluar dari kanvas
        newX = Math.max(
          0,
          Math.min(newX, canvasRect.width - activeElement.offsetWidth)
        );
        newY = Math.max(
          0,
          Math.min(newY, canvasRect.height - activeElement.offsetHeight)
        );

        activeElement.style.left = `${newX}px`;
        activeElement.style.top = `${newY}px`;
      }
    }
  }
});
