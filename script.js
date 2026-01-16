function generateQR() {
    const text = document.getElementById("text-input").value;
    const container = document.getElementById("qrcode");
    const wrapper = document.getElementById("qrcode-container");

    if (!text) {
        alert("Por favor, ingresa un texto o URL");
        return;
    }

    container.innerHTML = "";
    // Mostramos el contenedor blanco
    wrapper.style.visibility = "visible";

    new QRCode(container, {
        text: text,
        width: 256,
        height: 256,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
}

function generateQR() {
    const text = document.getElementById("text-input").value;
    const container = document.getElementById("qrcode");
    const wrapper = document.getElementById("qrcode-container");
    const downloadBtn = document.getElementById("download-btn");

    if (!text) {
        alert("Por favor, ingresa un texto o URL");
        return;
    }

    container.innerHTML = "";
    wrapper.style.visibility = "visible";

    new QRCode(container, {
        text: text,
        width: 256,
        height: 256,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    // Mostrar el botón de descarga después de un breve delay 
    // para asegurar que el canvas se haya renderizado
    setTimeout(() => {
        downloadBtn.style.display = "block";
    }, 100);
}

function downloadQR() {
    // Buscamos el elemento canvas dentro del div qrcode
    const canvas = document.querySelector("#qrcode canvas");
    
    if (canvas) {
        // Creamos un enlace temporal
        const link = document.createElement("a");
        link.download = "mi-codigo-qr.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
    } else {
        // Fallback para navegadores que renderizan como <img>
        const img = document.querySelector("#qrcode img");
        if (img) {
            const link = document.createElement("a");
            link.download = "mi-codigo-qr.png";
            link.href = img.src;
            link.click();
        }
    }
}