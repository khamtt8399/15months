/* ============ ĐẾM NGÀY YÊU ============ */
// [CHỈNH SỬA Ở ĐÂY] — đổi thành ngày bắt đầu yêu thật của hai bạn
const START_DATE = new Date("2025-05-17T00:00:00");

function updateCounter() {
	const now = new Date();
	let diff = Math.max(0, now - START_DATE);
	const days = Math.floor(diff / 86400000);
	const hours = Math.floor((diff % 86400000) / 3600000);
	const mins = Math.floor((diff % 3600000) / 60000);
	const secs = Math.floor((diff % 60000) / 1000);
	document.getElementById("c-days").textContent = days;
	document.getElementById("c-hours").textContent = String(hours).padStart(
		2,
		"0",
	);
	document.getElementById("c-mins").textContent = String(mins).padStart(
		2,
		"0",
	);
	document.getElementById("c-secs").textContent = String(secs).padStart(
		2,
		"0",
	);
}
updateCounter();
setInterval(updateCounter, 1000);

/* ============ AMBIENT FLOATING HEARTS ============ */
const ambient = document.getElementById("ambient-layer");
const symbols = ["💗"];
const heartColors = ["#d88c9a", "#eea9c0", "#c97b8c"];

function spawnAmbient(instant) {
	const el = document.createElement("div");
	el.className = "floaty";
	el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
	const size = 10 + Math.random() * 20;
	el.style.fontSize = size + "px";
	el.style.left = Math.random() * 100 + "vw";
	el.style.color =
		heartColors[Math.floor(Math.random() * heartColors.length)];
	el.style.setProperty("--drift", Math.random() * 60 - 30 + "px");
	const duration = 9 + Math.random() * 10;
	el.style.animationDuration = duration + "s";
	if (instant) {
		el.style.animationDelay = "-" + Math.random() * duration + "s";
	}
	ambient.appendChild(el);
	setTimeout(() => el.remove(), duration * 1000 + 400);
}

for (let i = 0; i < 18; i++) spawnAmbient(true); // đổ đầy màn hình ngay khi tải trang
setInterval(() => spawnAmbient(false), 650); // tiếp tục sinh tim đều đặn
/* ============ SCROLL REVEAL ============ */
const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(
	(entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add("in");
				io.unobserve(entry.target);
			}
		});
	},
	{ threshold: 0.15 },
);
revealEls.forEach((el) => io.observe(el));

/* ============ ENVELOPE / LETTER ============ */
const envelope = document.getElementById("envelope");
const letterPaper = document.getElementById("letter-paper");
function toggleEnvelope() {
	envelope.classList.toggle("open");
	letterPaper.classList.toggle("show");
	if (letterPaper.classList.contains("show")) {
		setTimeout(
			() =>
				letterPaper.scrollIntoView({
					behavior: "smooth",
					block: "center",
				}),
			500,
		);
	}
}
envelope.addEventListener("click", toggleEnvelope);
envelope.addEventListener("keydown", (e) => {
	if (e.key === "Enter" || e.key === " ") toggleEnvelope();
});

/* ============ TOUCH ZONE — nhiều tim hơn khi chạm vùng này ============ */
const touchZone = document.getElementById("touch-zone");
touchZone.addEventListener("click", (e) => {
	for (let i = 0; i < 5; i++) {
		setTimeout(() => {
			const rect = touchZone.getBoundingClientRect();
			const x = e.clientX + (Math.random() * 60 - 30);
			const y = e.clientY + (Math.random() * 60 - 30);
			spawnClickHeart(x, y);
		}, i * 70);
	}
});

/* ============ HOLD BUTTON — giữ 3 giây để hiện lời nhắn ============ */
const holdBtn = document.getElementById("hold-btn");
const holdProgress = document.getElementById("hold-progress");
const secretMsg = document.getElementById("secret-msg");
const CIRC = 2 * Math.PI * 64;
holdProgress.style.strokeDasharray = CIRC;
let holdTimer = null,
	holdStart = null;
const HOLD_DURATION = 3000;

function startHold() {
	holdStart = Date.now();
	cancelAnimationFrame(holdTimer);
	step();
}
function step() {
	const elapsed = Date.now() - holdStart;
	const pct = Math.min(1, elapsed / HOLD_DURATION);
	holdProgress.style.strokeDashoffset = CIRC * (1 - pct);
	if (pct < 1) {
		holdTimer = requestAnimationFrame(step);
	} else {
		secretMsg.classList.add("show");
	}
}
function endHold() {
	cancelAnimationFrame(holdTimer);
	if (!secretMsg.classList.contains("show")) {
		holdProgress.style.strokeDashoffset = CIRC;
	}
}
holdBtn.addEventListener("mousedown", startHold);
holdBtn.addEventListener(
	"touchstart",
	(e) => {
		e.preventDefault();
		startHold();
	},
	{ passive: false },
);
["mouseup", "mouseleave", "touchend", "touchcancel"].forEach((evt) => {
	holdBtn.addEventListener(evt, endHold);
});

/* ============ MUSIC PLAYER (file cục bộ do bạn chọn) ============ */
const audioEl = document.getElementById("audio-el");
// window.addEventListener("load", () => {
audioEl.play().catch(() => {
	// nếu trình duyệt chặn auto-play, thì sẽ hiện nút bật nhạc
	const musicBtn = document.createElement("button");
	musicBtn.className = "music-btn";
	musicBtn.innerHTML = "🎵";
	const musicLabel = document.createElement("div");
	musicLabel.className = "music-label";
	musicLabel.textContent = "bật nhạc";
	const playerWrap = document.createElement("div");
	playerWrap.className = "music-player";
	playerWrap.appendChild(musicBtn);
	playerWrap.appendChild(musicLabel);
	document.body.appendChild(playerWrap);

	let isPlaying = false;
	function toggleMusic() {
		if (isPlaying) {
			audioEl.pause();
			musicBtn.classList.remove("playing");
			musicLabel.textContent = "bật nhạc";
		} else {
			audioEl.play();
			musicBtn.classList.add("playing");
			musicLabel.textContent = "tắt nhạc";
		}
		isPlaying = !isPlaying;
	}
	musicBtn.addEventListener("click", toggleMusic);
});
