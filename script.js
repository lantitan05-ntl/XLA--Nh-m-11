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

    const originalSize = file.size;

    const reader = new FileReader();

    reader.onload = function(e) {

        const img = new Image();

        img.onload = function() {

            const canvas = document.getElementById("canvas");
            const ctx = canvas.getContext("2d");

            canvas.width = img.width;
            canvas.height = img.height;

            ctx.drawImage(img, 0, 0);

            const compressedData = canvas.toDataURL(
                "image/jpeg",
                quality.value / 100
            );

            // Tính dung lượng ảnh sau nén
            const compressedSize =
                Math.round((compressedData.length * 3) / 4);

            // Tính phần trăm giảm
            const reduction =
                (
                    ((originalSize - compressedSize) /
                        originalSize) * 100
                ).toFixed(2);

            // Hiển thị thông tin
            document.getElementById("originalSize").innerText =
                (originalSize / 1024).toFixed(2) + " KB";

            document.getElementById("compressedSize").innerText =
                (compressedSize / 1024).toFixed(2) + " KB";

            document.getElementById("reduction").innerText =
                reduction + "%";

            document.getElementById("sizeInfo").style.display =
                "block";

            // Link tải ảnh
            const download =
                document.getElementById("download");

            download.href = compressedData;
            download.download = "compressed.jpg";
            download.innerText = "📥 Tải Ảnh Đã Nén";
            download.style.display = "inline-block";
        };

        img.src = e.target.result;
    };

    reader.readAsDataURL(file);
}