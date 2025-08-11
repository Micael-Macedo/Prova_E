const mainPhotos = document.getElementById("main-photos")
const doorPhotos = document.getElementById("door")
const sliderPhotos = document.getElementById("photos")
const listPhotos = document.querySelectorAll("#main-photos img")
var currentPhoto = 0
var statusStyle = ""

function door() {
    sliderPhotos.style.display = "none"
    doorPhotos.style.display = "flex"
    mainPhotos.classList.remove("grid")
    mainPhotos.classList.remove("flex")
    statusStyle = "door"
    doorPhotos.innerHTML = ""
    let index = listPhotos.length
    listPhotos.forEach(photo => {
        var generatedDoor = generateDoor(photo.src, index)
        doorPhotos.appendChild(generatedDoor)
        index--;
    });

}

function grid() {
    doorPhotos.style.display = "none"
    sliderPhotos.style.display = "flex"
    mainPhotos.classList.remove("flex")
    mainPhotos.classList.add("grid")
    statusStyle = "grid"
}

function flex() {
    doorPhotos.style.display = "none"
    sliderPhotos.style.display = "flex"
    mainPhotos.classList.remove("grid")
    mainPhotos.classList.add("flex")
    statusStyle = "flex"
}

function slider() {
    currentPhoto += 1
    const doors = document.querySelectorAll('.door');

    if (currentPhoto >= listPhotos.length) {
        currentPhoto = 0
        doors.forEach((door) => {
            door.classList.remove('open');
        });
    }

    switch (statusStyle) {
        case 'door':
            doors.forEach((door, index) => {
                door.classList.toggle('open', index <= currentPhoto && currentPhoto != 0);
            });
            break;
        default:
            listPhotos[currentPhoto].scrollIntoView({
                inline: "center",
                behavior: "smooth"
            })
            break;
    }
}
flex()
function generateDoor(imageUrl, index) {
    const door = document.createElement("div")
    door.style.zIndex = index
    door.classList.add("door")
    door.innerHTML += `<img class="left" src="${imageUrl}"></img>`
    door.innerHTML += `<img class="right" src="${imageUrl}"></img>`
    return door
}
setInterval(() => {
    slider()
}, 2000);
