// tuyết
function createParticle() {
  const p = document.createElement("div");
  p.className = "particle";
  p.innerHTML = "❄";
  p.style.color = "white";
  p.style.left = Math.random() * 100 + "vw";
  p.style.fontSize = Math.random() * 10 + 8 + "px";
  p.style.animationDuration = Math.random() * 5 + 5 + "s";

  document.getElementById("effect-container").appendChild(p);

  setTimeout(() => p.remove(), 10000);
}

setInterval(createParticle, 200);
//
// lá vàng rơi
// function createParticle() {
//   const p = document.createElement("div");
//   p.className = "particle";
//   p.innerHTML = "🍂";
//   p.style.color = "white";
//   p.style.left = Math.random() * 100 + "vw";
//   p.style.fontSize = Math.random() * 10 + 8 + "px";
//   p.style.animationDuration = Math.random() * 5 + 5 + "s";

//   document.getElementById("effect-container").appendChild(p);

//   setTimeout(() => p.remove(), 10000);
// }

// setInterval(createParticle, 200);
//
// Cánh hoa đào rơi:
// function createParticle() {
//   const p = document.createElement("div");
//   p.className = "particle";
//   p.innerHTML = "🌸";
//   p.style.color = "white";
//   p.style.left = Math.random() * 100 + "vw";
//   p.style.fontSize = Math.random() * 10 + 8 + "px";
//   p.style.animationDuration = Math.random() * 5 + 5 + "s";

//   document.getElementById("effect-container").appendChild(p);

//   setTimeout(() => p.remove(), 10000);
// }

// setInterval(createParticle, 200);
// //
// Sao lấp lánh:
// function createParticle() {
//   const p = document.createElement("div");
//   p.className = "particle";
//   p.innerHTML = "✦";
//   p.style.color = "gold";
//   p.style.left = Math.random() * 100 + "vw";
//   p.style.fontSize = Math.random() * 10 + 8 + "px";
//   p.style.animationDuration = Math.random() * 5 + 5 + "s";

//   document.getElementById("effect-container").appendChild(p);

//   setTimeout(() => p.remove(), 10000);
// }

// setInterval(createParticle, 200);
// bong bóng
// const bubbles = document.getElementById("bubbles");

// function createBubble() {
//   const b = document.createElement("div");
//   b.className = "bubble";

//   const size = Math.random() * 20 + 8;

//   b.style.width = size + "px";
//   b.style.height = size + "px";
//   b.style.left = Math.random() * 100 + "vw";
//   b.style.animationDuration = 5 + Math.random() * 6 + "s";

//   bubbles.appendChild(b);

//   setTimeout(() => b.remove(), 11000);
// }

// setInterval(createBubble, 400);
//
