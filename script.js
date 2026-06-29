const upload = document.getElementById("upload");
const quality = document.getElementById("quality");
const value = document.getElementById("value");

quality.addEventListener("input", () => {
    value.innerText = quality.value + "%";
});

function compressImage() {

    const file = upload.files[0];

    if (!file) {
        alert("Vui lòng chọn ảnh!");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {

        const img = new Image();

        img.onload = function() {

            const canvas = document.getElementById("canvas");
            const ctx = canvas.getContext("2d");

            canvas.width = img.width;
            canvas.height = img.height;

            ctx.drawImage(img, 0, 0);

            const compressed = canvas.toDataURL(
                "image/jpeg",
                quality.value / 100
            );

            const download =
                document.getElementById("download");

            download.href = compressed;
            download.download = "compressed.jpg";
            download.innerText = "Tải ảnh đã nén";
            download.style.display = "inline-block";
        }

        img.src = e.target.result;
    }

    reader.readAsDataURL(file);
}