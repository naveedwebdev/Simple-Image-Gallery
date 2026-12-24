
const images = [
    {
        src: "https://picsum.photos/id/1015/800/500",
        caption: "Beautiful Nature"
    },
    {
        src: "https://picsum.photos/id/1016/800/500",
        caption: "Mountain View"
    },
    {
        src: "https://picsum.photos/id/1018/800/500",
        caption: "Amazing Landscape"
    },
    {
        src: "https://picsum.photos/id/1020/800/500",
        caption: "Beautiful Forest"
    }
];

let currentIndex = 0;
let slideshow = null;

const galleryImage = document.getElementById("galleryImage");
const imageNumber = document.getElementById("imageNumber");
const playPauseBtn = document.getElementById("playPauseBtn");

function showImage() {
    galleryImage.src = images[currentIndex].src;
    galleryImage.alt = images[currentIndex].caption;

    imageNumber.textContent =
        `Image ${currentIndex + 1} of ${images.length}`;
}

function nextImage() {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showImage();
}

function previousImage() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showImage();
}

function toggleSlideshow() {
    if (slideshow === null) {
        slideshow = setInterval(nextImage, 2000);
        playPauseBtn.textContent = "Pause Slideshow";
    } else {
        clearInterval(slideshow);
        slideshow = null;
        playPauseBtn.textContent = "Play Slideshow";
    }
}

// Display first image on page load
showImage();
