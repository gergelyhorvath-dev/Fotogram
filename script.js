const images = [
    "./img/basalt-coast.jpg",
    "./img/cliff-castle.jpg",
    "./img/cliff-monastery.jpg",
    "./img/desert-pyramid.jpg",
    "./img/forest-shrine.jpg",
    "./img/hidden-cave.jpg",
    "./img/ice-cave.jpg",
    "./img/jungle-temple.jpg",
    "./img/lost-temple.jpg",
    "./img/mystic-stone-circle.jpg",
    "./img/sea-cave.jpg",
    "./img/secret-canyon.jpg"
];
const galerie = document.getElementById("gallery");
const bild = document.getElementById("large-image");
let currentIndex = 0;


function renderGallery() {
    for (let i = 0; i < images.length; i++) {
        galerie.innerHTML += `<img src="${images[i]}" onclick="openImage(${i})" class="gallery-image">`
    }
}
renderGallery();

function openImage(index) {
    currentIndex = index;
    bild.innerHTML = `<div onclick="event.stopPropagation()">
                      <div class="dialog-header">
                        <span>${images[index].split("/").pop().replace(".jpg", "")}</span>
                        <button onclick="closeImage()" class="close-button">
                                <img src="./ikon/close.svg">
                            </button>
                      </div>
                      <img src="${images[index]}" class="large-image">

                      <div class="navigation">
                      <button onclick="previousImage()" class="previous-arrow"><img src="./ikon/Arrow-Left.svg"></button>
                      <span class="picture-number">${currentIndex + 1} / ${images.length}</span>
                      <button onclick="nextImage()" class="next-arrow"><img src="./ikon/Arrow-Right.svg"></button>
                      </div>
                      </div>`
    bild.showModal();
}

function closeImage() {
    const close = document.getElementById("large-image");
    close.close();
}





function nextImage() {
    currentIndex++;

    if (currentIndex === images.length) {
        currentIndex = 0;
    }
    openImage(currentIndex);
}


function previousImage() {
    currentIndex--;
    if (currentIndex === -1) {
        currentIndex = images.length - 1;
    }
    openImage(currentIndex);
}
/*Die beiden addEventListener für die Pfeiltasten habe ich erstmal drin gelassen, 
weil ich nicht wusste, wie ich die Tastatur-Navigation anders lösen kann.*/
document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") {
        nextImage();
    }
});
document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
        previousImage();
    }
});
