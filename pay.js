const scenarios = [
    {
        title: "Fake Payment Request",

        message: "You receive an unexpected request to approve a payment of ₹1,000. The sender says you must approve it immediately to avoid account problems.",

        choices: [
            "Approve the payment immediately",
            "Decline and verify through official support"
        ],

        safeChoice: 1,

        explanation: "An unexpected payment request is a warning sign. Never approve a payment because someone pressures you. Verify the request independently."
    },

    {
        title: "Fake Cashback Offer",

        message: "You receive a message saying you have won ₹5,000 cashback. To claim it, you must open an unfamiliar link and enter your payment details.",

        choices: [
            "Open the link and enter your details",
            "Ignore the link and verify the offer officially"
        ],

        safeChoice: 1,

        explanation: "Unexpected cashback offers can be scams. Never enter personal or financial information through unverified links."
    },

    {
        title: "Impersonation Fraud",

        message: "Someone calls pretending to be a customer support agent. They claim your account is at risk and ask you to share an OTP.",

        choices: [
            "Share the OTP",
            "Refuse and contact official customer support"
        ],

        safeChoice: 1,

        explanation: "Never share OTPs, PINs or passwords. Someone claiming to represent customer support is not proof of their identity."
    }
];

const practiceSection = document.getElementById("practice");
const scenarioTitle = document.getElementById("scenarioTitle");
const scenarioMessage = document.getElementById("scenarioMessage");

const choiceOne = document.getElementById("choiceOne");
const choiceTwo = document.getElementById("choiceTwo");

const feedback = document.getElementById("feedback");
const nextScenario = document.getElementById("nextScenario");

const closePractice = document.getElementById("closePractice");
const demoPay = document.getElementById("demoPay");

let currentScenario = 0;

function openScenario(index) {
    if (index < 0 || index >= scenarios.length) {
        return;
    }

    currentScenario = index;

    const scenario = scenarios[index];

    scenarioTitle.textContent = scenario.title;
    scenarioMessage.textContent = scenario.message;

    choiceOne.textContent = scenario.choices[0];
    choiceTwo.textContent = scenario.choices[1];

    choiceOne.disabled = false;
    choiceTwo.disabled = false;

    choiceOne.classList.remove("selected");
    choiceTwo.classList.remove("selected");

    feedback.hidden = true;
    feedback.textContent = "";
    feedback.className = "feedback";

    nextScenario.hidden = true;

    practiceSection.hidden = false;

    practiceSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function checkChoice(selectedChoice) {
    const scenario = scenarios[currentScenario];

    if (choiceOne.disabled || choiceTwo.disabled) {
        return;
    }

    const isSafe = selectedChoice === scenario.safeChoice;

    if (selectedChoice === 0) {
        choiceOne.classList.add("selected");
    } else {
        choiceTwo.classList.add("selected");
    }

    feedback.className = isSafe
        ? "feedback safe"
        : "feedback risky";

    const heading = isSafe
        ? "✅ Safe Choice!"
        : "⚠️ Risky Choice!";

    feedback.textContent = heading + " " + scenario.explanation;
    feedback.hidden = false;

    choiceOne.disabled = true;
    choiceTwo.disabled = true;

    nextScenario.hidden = false;

    feedback.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

document.querySelectorAll(".scenario-btn").forEach(button => {
    button.addEventListener("click", function () {
        const index = Number(this.dataset.scenario);
        openScenario(index);
    });
});

choiceOne.addEventListener("click", function () {
    checkChoice(0);
});

choiceTwo.addEventListener("click", function () {
    checkChoice(1);
});

nextScenario.addEventListener("click", function () {
    const nextIndex = (currentScenario + 1) % scenarios.length;
    openScenario(nextIndex);
});

closePractice.addEventListener("click", function () {
    practiceSection.hidden = true;

    document.getElementById("simulation").scrollIntoView({
        behavior: "smooth"
    });
});

demoPay.addEventListener("click", function () {
    openScenario(0);
});
