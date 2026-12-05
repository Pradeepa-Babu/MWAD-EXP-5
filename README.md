# MWAD-EXP-5
# Ex05 Image Carousel
## NAME: PRADEEPA B
## REG NO: 212225040308
## Date:05/12/2026

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
### index.html
```

<!DOCTYPE html>
<html>
<head>
    <title>Image Carousel</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="carousel">
        <h2>Image Carousel</h2>
        <h3> By: PRADEEPA B (212225040308) </h3>

        <div class="image-container">
            <img id="carouselImage"
            src="https://picsum.photos/id/1015/600/350"
            alt="Carousel Image">
        </div>

        <div class="buttons">
            <button onclick="previousImage()">Previous</button>
            <button onclick="nextImage()">Next</button>
        </div>

        <p id="imageNumber"></p>
    </div>

    <script src="script.js"></script>
</body>
</html>

```
### style.css
```

body {
    font-family: Arial, sans-serif;
    background-color: #f0f0f0;
    text-align: center;
}

.carousel {
    width: 650px;
    margin: 50px auto;
    padding: 20px;
    background-color: white;
    border-radius: 10px;
    box-shadow: 0 0 10px gray;
}

h2 {
    color: #333;
}

.image-container img {
    width: 600px;
    height: 350px;
    border-radius: 10px;
    object-fit: cover;
}

.buttons {
    margin-top: 20px;
}

button {
    padding: 10px 20px;
    margin: 5px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}

button:hover {
    background-color: #0056b3;
}

p {
    font-weight: bold;
}

```
### script.js
```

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

```

## OUTPUT
<img width="867" height="767" alt="Screenshot 2026-12-05 152506" src="https://github.com/user-attachments/assets/53c540a8-93f3-4e20-b093-2bd50ca65e4b" />


## RESULT
The program for creating Image Carousel using React is executed successfully.
