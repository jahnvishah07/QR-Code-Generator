const qrText = document.getElementById("qrText");

const generateBtn = document.getElementById("generateBtn");

const clearBtn = document.getElementById("clearBtn");

const downloadBtn = document.getElementById("downloadBtn");

const qrResult = document.getElementById("qrResult");

const qrImage = document.getElementById("qrImage");

const errorMessage = document.getElementById("errorMessage");

const characterCount = document.getElementById("characterCount");

const loadingSection = document.getElementById("loadingSection");
const MAX_CHARACTERS = 500;
qrText.addEventListener("input", function () {

    const currentLength = qrText.value.length;

    characterCount.textContent =
        currentLength + " / " + MAX_CHARACTERS;
    if (qrText.value.trim() !== "") {

        errorMessage.textContent = "";

    }

});
function generateQRCode() {
    const text = qrText.value.trim();
    if (text === "") {

        errorMessage.textContent =
            "Please enter some text or a URL.";

        qrResult.classList.add("hidden");

        loadingSection.classList.add("hidden");

        qrText.focus();

        return;

    }
    errorMessage.textContent = "";
    qrResult.classList.add("hidden");
    loadingSection.classList.remove("hidden");
    generateBtn.disabled = true;

    generateBtn.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> Generating...';
    const encodedText =
        encodeURIComponent(text);
    const qrURL =
        "https://api.qrserver.com/v1/create-qr-code/?size=400x400&data="
        + encodedText;
    qrImage.onload = function () {
        loadingSection.classList.add("hidden");
        qrResult.classList.remove("hidden");
        generateBtn.disabled = false;
        generateBtn.innerHTML =
            '<i class="fa-solid fa-qrcode"></i> Generate QR';
        qrResult.scrollIntoView({

            behavior: "smooth",

            block: "nearest"

        });

    };
    qrImage.onerror = function () {

        loadingSection.classList.add("hidden");

        qrResult.classList.add("hidden");


        errorMessage.textContent =
            "Unable to generate QR code. Please check your internet connection.";


        generateBtn.disabled = false;


        generateBtn.innerHTML =
            '<i class="fa-solid fa-qrcode"></i> Generate QR';

    };
    qrImage.src = qrURL;

}
generateBtn.addEventListener(
    "click",
    generateQRCode
);
qrText.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            event.preventDefault();

            generateQRCode();

        }

    }
);
clearBtn.addEventListener(
    "click",
    function () {
        qrText.value = "";
        qrImage.src = "";
        qrResult.classList.add("hidden");
        loadingSection.classList.add("hidden");

        errorMessage.textContent = "";

        characterCount.textContent =
            "0 / " + MAX_CHARACTERS;

        generateBtn.disabled = false;


        generateBtn.innerHTML =
            '<i class="fa-solid fa-qrcode"></i> Generate QR';

        qrText.focus();

    }
);
downloadBtn.addEventListener(
    "click",
    async function () {

        if (
            qrImage.src === "" ||
            qrResult.classList.contains("hidden")
        ) {

            alert(
                "Please generate a QR code first."
            );

            return;

        }
        const originalButtonContent =
            downloadBtn.innerHTML;
        downloadBtn.disabled = true;


        downloadBtn.innerHTML =
            '<i class="fa-solid fa-spinner fa-spin"></i> Downloading...';


        try {

            const response =
                await fetch(qrImage.src);

            if (!response.ok) {

                throw new Error(
                    "Failed to download QR code."
                );

            }

            const blob =
                await response.blob();

            const imageURL =
                URL.createObjectURL(blob);

            const downloadLink =
                document.createElement("a");


            downloadLink.href =
                imageURL;


            downloadLink.download =
                "qr-code.png";

            document.body.appendChild(
                downloadLink
            );

            downloadLink.click();

            document.body.removeChild(
                downloadLink
            );

            URL.revokeObjectURL(
                imageURL
            );

        }

        catch (error) {

            console.error(
                "Download Error:",
                error
            );


            alert(
                "Unable to download QR code. Please try again."
            );

        }

        finally {

            downloadBtn.disabled = false;

            downloadBtn.innerHTML =
                originalButtonContent;

        }

    }
);
window.addEventListener(
    "load",
    function () {

        qrText.focus();

    }
);