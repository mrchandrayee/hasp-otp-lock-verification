const hasp = document.querySelector("#hasp");
const input = document.querySelector("#otp");
const slots = [...document.querySelectorAll(".digit-slot")];
const status = document.querySelector("#status");
const resend = document.querySelector("#resend");
const resendText = document.querySelector("#resendText");
const form = document.querySelector("#otpForm");
const heading = document.querySelector("#heading");
const description = document.querySelector("#description");
const successActions = document.querySelector("#successActions");
const continueButton = document.querySelector("#continueButton");

const DEMO_OTP = "7305"; // Front-end demo only.
let remaining = 29;
let countdownTimer;

function renderDigits() {
  const value = input.value.replace(/\D/g, "").slice(0, 4);
  if (input.value !== value) input.value = value;
  slots.forEach((slot, index) => {
    const digit = value[index] || "";
    slot.querySelector("b").textContent = digit || "–";
    slot.classList.toggle("filled", Boolean(digit));
    slot.classList.toggle("active", index === Math.min(value.length, 3));
  });
  return value;
}

function setStatus(message, state = "") {
  status.textContent = message;
  status.className = `hasp-status ${state}`.trim();
}

function setState(state) {
  hasp.dataset.state = state;
}

function tuneRoll(distance) {
  const duration = Math.min(640, 240 + distance * 40);
  hasp.style.setProperty("--hasp-roll", `${duration}ms`);
}

function verify() {
  const value = renderDigits();
  if (value.length !== 4) {
    setStatus("Enter all 4 digits to continue.");
    return;
  }
  tuneRoll(value.split("").filter((digit, i) => digit !== DEMO_OTP[i]).length);
  if (value === DEMO_OTP) {
    setState("success");
    setStatus("Verification successful. Your phone is confirmed.", "success");
    heading.textContent = "You're in";
    description.textContent = "Your number is confirmed on this device.";
    form.hidden = true;
    resend.hidden = true;
    successActions.hidden = false;
  } else {
    setState("error");
    setStatus("That code didn't match. Try again.", "error");
    input.value = "";
    renderDigits();
    window.setTimeout(() => setState("idle"), 500);
    input.focus();
  }
}

input.addEventListener("input", () => {
  if (hasp.dataset.state === "error") setState("idle");
  setStatus("");
  const value = renderDigits();
  if (value.length === 4) {
    setStatus("Checking the code...");
    window.setTimeout(() => {
      if (!form.hidden && input.value.length === 4) verify();
    }, 360);
  }
});

form.addEventListener("submit", event => {
  event.preventDefault();
  verify();
});

function startCountdown() {
  clearInterval(countdownTimer);
  remaining = 29;
  resend.disabled = true;
  updateCountdown();
  countdownTimer = window.setInterval(() => {
    remaining -= 1;
    updateCountdown();
    if (remaining <= 0) {
      clearInterval(countdownTimer);
      resend.disabled = false;
      resendText.textContent = "Resend code";
    }
  }, 1000);
}

function updateCountdown() {
  resendText.textContent = `Resend code in 0:${String(remaining).padStart(2, "0")}`;
}

resend.addEventListener("click", () => {
  if (resend.disabled) return;
  input.value = "";
  renderDigits();
  setStatus("Demo code refreshed. Use 7305.", "success");
  input.focus();
  startCountdown();
});

continueButton.addEventListener("click", () => {
  heading.textContent = "Welcome aboard";
  description.textContent = "Your demo verification is complete.";
  successActions.innerHTML = '<p class="hasp-status success">✓ All set. You can close this demo.</p>';
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    input.value = "";
    renderDigits();
    input.focus();
  }
});

startCountdown();
window.addEventListener("load", () => input.focus());
