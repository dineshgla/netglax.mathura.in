// Modal logic for playing clicked video with sound
const clips = document.querySelectorAll(".clip");
const modal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");
const closeModal = document.getElementById("closeModal");

clips.forEach(clip => {
  clip.addEventListener("click", () => {
    const videoSrc = clip.getAttribute("data-video");
    modalVideo.src = videoSrc;
    modal.style.display = "flex";
    modalVideo.play();
  });
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
  modalVideo.pause();
  modalVideo.src = "";
});

window.addEventListener("click", e => {
  if (e.target === modal) {
    modal.style.display = "none";
    modalVideo.pause();
    modalVideo.src = "";
  }
});