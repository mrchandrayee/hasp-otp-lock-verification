# HASP — Animated OTP Lock Verification

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/hasp-otp-lock-verification/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable reconstruction of the uploaded 5.63-second screen recording.

## Video observations

The recording shows a dark OTP verification screen branded `HASP — HTML · CSS · JS` with a `localhost / hasp` label.

Visible UI:
- Heading: "Check your phone".
- Masked phone number: `+1 415 ••• 0142`.
- Four OTP digit slots inside a dark lock body.
- A grey U-shaped lock shackle above the input.
- Gold active digit outline and resend countdown.
- Invalid code feedback in red.
- On success, the shackle lifts and rotates, turns green, and the card changes to "You're in".
- A Continue button appears.
- Three source preview cards: `index.html`, `hasp.css`, `hasp.js`.

## Readable source fragments transcribed from the video

### HTML
```html
<div class="hasp-lock">
  <svg class="hasp-shackle" viewBox="0 0 120 80">
  <div class="hasp-body">
    <input class="hasp-input" id="otp" type="text">
    <span class="hasp-wheel">
    <span class="hasp-ring">
  </div>
</div>
```

### CSS
```css
.hasp[data-state='success']
  .hasp-shackle {
  translate: 0 -18px;
  rotate: 28deg;
}

.hasp[data-state='error']
  .hasp-status {
  color: var(--hasp-bad);
}
```

### JavaScript
```js
// longer rolls take longer
strip.style.setProperty(
  '--hasp-roll',
  `${Math.min(640, 240 + dist * 40)}ms`
);
input.setAttribute('autocomplete', 'one-time-code');
```

## Implemented features

- Four-digit OTP field with four visual digit slots.
- `autocomplete="one-time-code"` for supported browser/SMS autofill integrations.
- Auto-check after all four digits are entered.
- Incorrect code error state with shake animation.
- Correct demo code unlocks the animated shackle.
- Success state changes lock to green and displays Continue.
- Resend countdown and reset interaction.
- Escape key clears the code.
- Responsive layout and reduced-motion support.
- No dependencies or build process.

## Demo code

Enter **7305** for successful verification. Other four-digit codes show the error state.

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Project structure

```text
hasp-otp-lock-verification/
├── index.html
├── hasp.css
├── hasp.js
└── README.md
```

## Security and accuracy note

This is a front-end interaction demo only. It does not send SMS or perform real phone verification. The readable code fragments were transcribed from the video; the remaining source is a functional reconstruction, not a verbatim extraction of the creator's full repository.
