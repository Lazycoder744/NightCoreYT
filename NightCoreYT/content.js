function disablePitchCompensation(video) {
    if (!video) return;
    video.preservesPitch = false;
    video.webkitPreservesPitch = false;
    video.mozPreservesPitch = false;
}
function apply() {
    const video = document.querySelector("video");
    if (video) disablePitchCompensation(video);
}
apply();
const observer = new MutationObserver(apply);
observer.observe(document.documentElement, {
    childList: true,
    subtree: true
});
