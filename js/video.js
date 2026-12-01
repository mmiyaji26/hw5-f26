var video = document.querySelector("#player1");
var slider = document.querySelector("#slider");
var volume = document.querySelector("#volume");
var muteButton = document.querySelector("#mute");

// Turn off autoplay and let the video load so Skip Ahead can work before Play.
video.autoplay = false;
video.loop = false;
video.preload = "auto";
video.pause();

window.addEventListener("load", function() {
	console.log("Good job opening the window");
});

function updateVolume() {
	volume.textContent = Math.round(video.volume * 100) + "%";
}

document.querySelector("#play").addEventListener("click", function() {
	video.play();
	updateVolume();
});

document.querySelector("#pause").addEventListener("click", function() {
	video.pause();
});

document.querySelector("#slower").addEventListener("click", function() {
	video.playbackRate = video.playbackRate * 0.9;
	console.log("Playback speed:", video.playbackRate);
});

document.querySelector("#faster").addEventListener("click", function() {
	// Dividing by 0.9 undoes the slowdown.
	video.playbackRate = video.playbackRate / 0.9;
	console.log("Playback speed:", video.playbackRate);
});

document.querySelector("#skip").addEventListener("click", function() {
	var nextTime = video.currentTime + 10;
	if (nextTime > video.duration) {
		nextTime = 0;
	}
	video.currentTime = nextTime;
	console.log("Current time:", video.currentTime);
});

muteButton.addEventListener("click", function() {
	video.muted = !video.muted;
	if (video.muted) {
		muteButton.textContent = "Unmute";
	} else {
		muteButton.textContent = "Mute";
	}
});

slider.addEventListener("input", function() {
	video.volume = slider.value / 100;
	updateVolume();
});

document.querySelector("#vintage").addEventListener("click", function() {
	video.classList.add("oldSchool");
});

document.querySelector("#orig").addEventListener("click", function() {
	video.classList.remove("oldSchool");
});
