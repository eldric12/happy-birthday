/* Dark mode toggle */
function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
}

/* Elements */
const camera = document.getElementById('camera');
const canvas = document.getElementById('snapshot');
const captureButton = document.getElementById('captureButton');
const capturedPhotoDiv = document.getElementById('capturedPhotoDiv');
const capturedPhoto = document.getElementById('capturedPhoto');
const birthdaySong = document.getElementById('birthdaySong');
const birthdayMessage = document.getElementById('birthdayMessage');

/* Camera open */
function openCamera() {
  navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } })
    .then((stream) => {
      camera.srcObject = stream;
      camera.classList.remove('hidden');
      captureButton.classList.remove('hidden');
    })
    .catch((error) => {
      console.error("Camera access denied:", error);
      alert("Camera access is needed to take a selfie. Please allow camera permissions.");
    });
}

function capturePhoto() {
  const context = canvas.getContext('2d');
  canvas.width = camera.videoWidth;
  canvas.height = camera.videoHeight;

  context.drawImage(camera, 0, 0);
  canvas.classList.remove('hidden');

  const imageData = canvas.toDataURL('image/png');
  document.getElementById("capturedPhoto").src = imageData;
  document.getElementById("capturedPhotoDiv").classList.remove("hidden");

  // Enable Celebrate button ONLY after photo captured
  document.getElementById("celebrateBtn").disabled = false;

  stopCamera();
}


/* Stop camera */
function stopCamera() {
  const stream = camera.srcObject;
  if (!stream) {
    camera.classList.add('hidden');
    captureButton.classList.add('hidden');
    return;
  }
  const tracks = stream.getTracks();
  tracks.forEach(track => track.stop());
  camera.srcObject = null;
  camera.classList.add('hidden');
  captureButton.classList.add('hidden');
}

/* Celebrate function */
function celebrate() {
  // Show audio player and play song
  birthdaySong.classList.remove('hidden');
  try {
    birthdaySong.currentTime = 0;
    birthdaySong.play();
  } catch (e) {
    console.warn('Audio play blocked or failed:', e);
  }

  // Show birthday message
  birthdayMessage.classList.remove('hidden');

  // Confetti!
  if (typeof confetti === 'function') {
    confetti({
      particleCount: 180,
      spread: 100,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      confetti({
        particleCount: 90,
        spread: 120,
        startVelocity: 30,
        origin: { y: 0.6 }
      });
    }, 500);

    // Extra celebration burst
    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });
    }, 1000);
  }
}
