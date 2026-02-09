const gallery = document.getElementById("gallery")
const popup = document.getElementById("popup")
let driveLink = ""

fetch("projects.json")
  .then(res => res.json())
  .then(data => {
    data.forEach(item => {
      const img = document.createElement("img")
      img.src = item.thumbnail
      img.onclick = () => {
        driveLink = item.drive
        popup.classList.remove("hidden")
      }
      gallery.appendChild(img)
    })
  })

document.getElementById("download").onclick = () => {
  window.open(driveLink, "_blank")
}

document.getElementById("donate").onclick = () => {
  window.open("https://saweria.co/Ismaildesu", "_blank")
}
