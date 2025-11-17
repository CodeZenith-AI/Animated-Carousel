const carouselCards = document.querySelectorAll(".card");
const carouselDots = document.querySelectorAll(".dot");
const navArrowLeft = document.querySelector(".nav-arrow.left");
const navArrowRight = document.querySelector(".nav-arrow.right");

let activeIndex = 0;
let animationInProgress = false;

function renderCarousel(newIndex) {
	if (animationInProgress) return;
	animationInProgress = true;

	activeIndex = (newIndex + carouselCards.length) % carouselCards.length;

	carouselCards.forEach((card, i) => {
		const relativePos = (i - activeIndex + carouselCards.length) % carouselCards.length;

		card.classList.remove(
			"center",
			"left-1",
			"left-2",
			"right-1",
			"right-2",
			"hidden"
		);

		if (relativePos === 0) card.classList.add("center");
		else if (relativePos === 1) card.classList.add("right-1");
		else if (relativePos === 2) card.classList.add("right-2");
		else if (relativePos === carouselCards.length - 1) card.classList.add("left-1");
		else if (relativePos === carouselCards.length - 2) card.classList.add("left-2");
		else card.classList.add("hidden");
	});

	carouselDots.forEach((dot, i) => {
		dot.classList.toggle("active", i === activeIndex);
	});

	setTimeout(() => {}, 300);

	setTimeout(() => {
		animationInProgress = false;
	}, 800);
}

navArrowLeft.addEventListener("click", () => {
	renderCarousel(activeIndex - 1);
});

navArrowRight.addEventListener("click", () => {
	renderCarousel(activeIndex + 1);
});

carouselDots.forEach((dot, i) => {
	dot.addEventListener("click", () => {
		renderCarousel(i);
	});
});

carouselCards.forEach((card, i) => {
	card.addEventListener("click", () => {
		renderCarousel(i);
	});
});

document.addEventListener("keydown", (e) => {
	if (e.key === "ArrowLeft") renderCarousel(activeIndex - 1);
	else if (e.key === "ArrowRight") renderCarousel(activeIndex + 1);
});

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener("touchstart", (e) => {
	touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener("touchend", (e) => {
	touchEndX = e.changedTouches[0].screenX;
	handleSwipeGesture();
});

function handleSwipeGesture() {
	const swipeThreshold = 50;
	const swipeDistance = touchStartX - touchEndX;

	if (Math.abs(swipeDistance) > swipeThreshold) {
		if (swipeDistance > 0) renderCarousel(activeIndex + 1);
		else renderCarousel(activeIndex - 1);
	}
}

renderCarousel(0);
