const gift = document.querySelector("#gift");
const ghostReveal = document.querySelector("#ghost-reveal");
const giftAgeStage = document.querySelector("#gift-age-stage");
const openGiftButton = document.querySelector("#open-gift");
const buttonHint = document.querySelector("#button-hint");
const birthdayContent = document.querySelector(".birthday-content");
const memoryPage = document.querySelector("#memory-page");
const ageReveal = document.querySelector("#age-reveal");
const continueToNoteButton = document.querySelector("#continue-to-note");
const birthdayNotePage = document.querySelector("#birthday-note-page");
const birthdayNote = document.querySelector("#birthday-note");
const backToMemoryButton = document.querySelector("#back-to-memory");
const questionPage = document.querySelector("#question-page");
const goToQuestionButton = document.querySelector("#go-to-question");
const backToNoteButton = document.querySelector("#back-to-note");
const questionForm = document.querySelector("#question-form");
const answerFeedback = document.querySelector("#answer-feedback");
const submittedAnswer = document.querySelector("#submitted-answer");
const personalDescriptionForm = document.querySelector("#personal-description-form");
const personalDescription = document.querySelector("#personal-description");
const descriptionFeedback = document.querySelector("#description-feedback");
const submittedDescription = document.querySelector("#submitted-description");
const closingPage = document.querySelector("#closing-page");
const feedbackSendStatus = document.querySelector("#feedback-send-status");
const confettiLayer = document.querySelector("#confetti");
const countdownOverlay = document.querySelector("#countdown-overlay");
const countdownNumber = document.querySelector("#countdown-number");
let selectedThambiAnswer = "";

const confettiColors = ["#e889a9", "#a48bc5", "#f3cb78", "#96c9b5", "#f3a978", "#c5a5db"];

function runOpeningCountdown() {
  let count = 3;

  const updateCount = () => {
    countdownNumber.textContent = count;
    countdownNumber.style.animation = "none";
    void countdownNumber.offsetWidth;
    countdownNumber.style.animation = "";

    if (count === 1) {
      window.setTimeout(() => countdownOverlay.classList.add("is-hidden"), 700);
      window.clearInterval(countdownTimer);
      return;
    }

    count -= 1;
  };

  const countdownTimer = window.setInterval(() => {
    updateCount();
  }, 1000);
  updateCount();
}

runOpeningCountdown();

window.setTimeout(() => {
  ghostReveal.hidden = true;
  giftAgeStage.hidden = false;
  openGiftButton.hidden = false;
  buttonHint.hidden = false;
}, 2600);

function celebrate() {
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < 68; index += 1) {
    const piece = document.createElement("span");
    const delay = Math.random() * 0.85;
    const duration = 2.7 + Math.random() * 1.8;

    piece.className = "confetti";
    piece.style.setProperty("--x", `${Math.random() * 100}%`);
    piece.style.setProperty("--size", `${5 + Math.random() * 6}px`);
    piece.style.setProperty("--color", confettiColors[index % confettiColors.length]);
    piece.style.setProperty("--delay", `${delay}s`);
    piece.style.setProperty("--duration", `${duration}s`);
    piece.style.setProperty("--drift", `${Math.random() * 150 - 75}px`);
    piece.style.setProperty("--spin", `${Math.random() * 900 - 450}deg`);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
    fragment.append(piece);
  }

  confettiLayer.replaceChildren(fragment);
}

openGiftButton.addEventListener("click", () => {
  gift.classList.add("is-open");
  gift.setAttribute("aria-label", "Your birthday present is open");
  openGiftButton.hidden = true;
  buttonHint.hidden = true;
  celebrate();

  window.setTimeout(() => {
    birthdayContent.hidden = true;
    memoryPage.hidden = false;
    ageReveal.hidden = false;
    window.requestAnimationFrame(() => ageReveal.classList.add("is-visible"));
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => memoryPage.classList.add("is-visible"));
    });
    memoryPage.querySelector("h2").focus({ preventScroll: true });
    const revealDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 700;
    window.setTimeout(() => {
      continueToNoteButton.hidden = false;
    }, revealDelay);
  }, 950);
});

continueToNoteButton.addEventListener("click", () => {
  memoryPage.hidden = true;
  birthdayNotePage.hidden = false;
  birthdayNote.querySelector("h2").focus({ preventScroll: true });
});

backToMemoryButton.addEventListener("click", () => {
  birthdayNotePage.hidden = true;
  memoryPage.hidden = false;
  memoryPage.querySelector("h2").focus({ preventScroll: true });
});

goToQuestionButton.addEventListener("click", () => {
  birthdayNotePage.hidden = true;
  questionPage.hidden = false;
  questionPage.querySelector("h2").focus({ preventScroll: true });
});

backToNoteButton.addEventListener("click", () => {
  questionPage.hidden = true;
  birthdayNotePage.hidden = false;
  birthdayNote.querySelector("h2").focus({ preventScroll: true });
});

questionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const selectedAnswer = questionForm.querySelector('input[name="answer"]:checked');

  if (!selectedAnswer) {
    questionForm.querySelector('input[name="answer"]').reportValidity();
    return;
  }

  submittedAnswer.textContent = selectedAnswer.value;
  selectedThambiAnswer = selectedAnswer.value;
  questionForm.hidden = true;
  answerFeedback.hidden = false;
  answerFeedback.focus({ preventScroll: true });
  personalDescriptionForm.hidden = false;
  personalDescription.focus({ preventScroll: true });
});

personalDescription.addEventListener("input", () => personalDescription.setCustomValidity(""));

personalDescriptionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const description = personalDescription.value.trim();

  if (!description) {
    personalDescription.setCustomValidity("Please write a few words about me.");
    personalDescription.reportValidity();
    return;
  }

  submittedDescription.textContent = description;
  personalDescriptionForm.hidden = true;
  descriptionFeedback.hidden = false;
  descriptionFeedback.focus({ preventScroll: true });

  questionPage.hidden = true;
  closingPage.hidden = false;
  closingPage.querySelector("h2").focus({ preventScroll: true });

  const feedbackMessage = `${selectedThambiAnswer}\n\n${description}`;
  const whatsappUrl = `https://wa.me/919363664165?text=${encodeURIComponent(feedbackMessage)}`;
  document.querySelector("#open-whatsapp-feedback").href = whatsappUrl;
  feedbackSendStatus.textContent = "Your feedback is ready. Tap below, then tap Send in WhatsApp.";
});
