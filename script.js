
const images = [
    "https://picsum.photos/id/1015/600/350",
    "https://picsum.photos/id/1018/600/350",
    "https://picsum.photos/id/1020/600/350",
    "https://picsum.photos/id/1039/600/350"
];

let currentIndex = 0;

const carouselImage = document.getElementById("carouselImage");
const imageNumber = document.getElementById("imageNumber");

// Display image
function displayImage() {
    carouselImage.src = images[currentIndex];
    imageNumber.innerHTML =
        "Image " + (currentIndex + 1) + " of " + images.length;
}

// Next image
function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    displayImage();
}

// Previous image
function previousImage() {
    currentIndex =
        (currentIndex - 1 + images.length) % images.length;
    displayImage();
}

// Automatic image rotation
setInterval(nextImage, 3000);

// Initial display
displayImage();
