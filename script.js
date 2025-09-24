const input = document.getElementById("url-input");
const button = document.getElementById("generate-btn");
const qrbox = document.getElementById("qrcode-box");
const downloadBtn = document.getElementById("download-btn");

button.addEventListener("click", ()=>{
    const text = input.value.trim();

    if(!text){
        alert("insert a url!");
        return;
    }

    qrbox.innerHTML = "";

    new QRCode(qrbox, {
        text: text,
        width: 200,
        height: 200,
        colorDark: "#162338ff",
        colorLight: "#ffffff",
    })
})


downloadBtn.addEventListener("click", () => {
    if (!qrbox.querySelector("img")) {
        alert("Generate a QR code first!");
        return;
    }

    const qrImg = qrbox.querySelector("img").src;
    const a = document.createElement("a");
    a.href = qrImg;
    a.download = "qrcode.png";
    a.click();
});