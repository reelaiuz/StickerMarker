import { removeBackground } from "https://cdn.jsdelivr.net/npm/@imgly/background-removal/+esm";

const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const removeBtn = document.getElementById("removeBtn");
const download = document.getElementById("download");

removeBtn.addEventListener("click", async () => {

    if (!imageInput.files.length) {
        alert("Avval rasm tanlang.");
        return;
    }

    removeBtn.disabled = true;
    removeBtn.innerText = "⏳ Tayyorlanmoqda...";

    try {

        const file = imageInput.files[0];

        const blob = await removeBackground(file);

        const url = URL.createObjectURL(blob);

        preview.src = url;
        preview.style.display = "block";

        download.href = url;

        removeBtn.innerText = "✅ Tayyor";

    } catch (e) {

        alert("Xatolik yuz berdi!");

        console.error(e);

        removeBtn.innerText = "✨ Stiker yaratish";

    }

    removeBtn.disabled = false;

});