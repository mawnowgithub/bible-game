import statementsBible from "./testament.js";
import trueFalse from "./trueFalse.js";
import multiple from "./multiple.js";
import teach from "./teach.js";

window.addEventListener("load", () => {
	init();
});

const SELECTORS = {
	TYPE_SELECTION: "#type-selection",
	CATEGORY_BUTTON: ".category-button",
	QUESTIONS: "#questions",
	CATEGORY_NAME: "#category-name",
	BACK_BUTTON: "#back-button",
	QUESTION_TEXT: "#question-text",
	NEW_QUESTION: "#new-question",
	TIMER_SECTION: "#timer-section",
	TIMER_BUTTON: "#activate-timer",
	TIMER_TEXT: "#time-left",
};

const CLASSES = {
	HIDDEN: "hide",
};

let dataSource = "";
let cicle = null;

const allData = {
	testament: statementsBible,
	trueFalse: trueFalse,
	multiple: multiple,
	teach: teach,
};

const init = () => {
	console.log("ready");
	addListeners();
};

const toggleUi = () => {
	const questions = document.querySelector(SELECTORS.QUESTIONS);
	const typeSelection = document.querySelector(SELECTORS.TYPE_SELECTION);

	const isQuestionHidden = [...questions.classList].includes(CLASSES.HIDDEN);

	if (isQuestionHidden) {
		questions.classList.remove(CLASSES.HIDDEN);
		typeSelection.classList.add(CLASSES.HIDDEN);
	} else {
		questions.classList.add(CLASSES.HIDDEN);
		typeSelection.classList.remove(CLASSES.HIDDEN);
	}
};

const updateQuestions = (name = "", source = "") => {
	const questionType = document.querySelector(SELECTORS.CATEGORY_NAME);
	questionType.innerHTML = name;
	dataSource = source;
};

const loadNewQuestion = () => {
	const questions = allData[dataSource];
	const questionText = document.querySelector(SELECTORS.QUESTION_TEXT);
	const timer = document.querySelector(SELECTORS.TIMER_SECTION);

	const newIndex = Math.floor(Math.random() * questions.length);
	questionText.innerHTML = questions[newIndex];

	if (dataSource === "teach") {
		timer.classList.remove(CLASSES.HIDDEN);
	} else {
		timer.classList.add(CLASSES.HIDDEN);
	}

	if (cicle) {
		const timeLeft = document.querySelector(SELECTORS.TIMER_TEXT);
		const timerButton = document.querySelector(SELECTORS.TIMER_BUTTON);
		const timeStart = 30;
		timeLeft.innerHTML = timeStart;
		timerButton.innerHTML = "Iniciar reloj";
		timerButton.classList.remove("running");
		clearInterval(cicle);
		cicle = null;
	}
};

const addListeners = () => {
	const buttons = document.querySelectorAll(SELECTORS.CATEGORY_BUTTON);
	const backButton = document.querySelector(SELECTORS.BACK_BUTTON);
	const newQuestionButton = document.querySelector(SELECTORS.NEW_QUESTION);
	const timerButton = document.querySelector(SELECTORS.TIMER_BUTTON);

	[...buttons].forEach((button) => {
		button.addEventListener("click", () => {
			toggleUi();
			updateQuestions(button.dataset.name, button.dataset.source);
			loadNewQuestion();
		});
	});

	backButton.addEventListener("click", () => {
		toggleUi();
		updateQuestions();
	});

	newQuestionButton.addEventListener("click", () => {
		loadNewQuestion();
	});

	timerButton.addEventListener("click", () => {
		const isRunning = [...timerButton.classList].includes("running");
		const timeLeft = document.querySelector(SELECTORS.TIMER_TEXT);
		let timeStart = 30;

		if (isRunning) {
			timeStart = 30;
			timeLeft.innerHTML = timeStart;
			timerButton.innerHTML = "Iniciar reloj";
			timerButton.classList.remove("running");
			clearInterval(cicle);
			cicle = null;
			return;
		}

		timerButton.innerHTML = "Detener Reloj";
		timerButton.classList.add("running");

		cicle = setInterval(() => {
			if (timeStart === 0) {
				timeLeft.innerHTML = 30;
				timerButton.innerHTML = "Iniciar Reloj";
				timerButton.classList.remove("running");
				clearInterval(cicle);
				cicle = null;
				return;
			}

			timeStart -= 1;
			timeLeft.innerHTML = timeStart;
		}, 1000);
	});
};
