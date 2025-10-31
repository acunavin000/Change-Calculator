// main.js - robust, self-contained, attaches event listener after DOM ready

// returns array of {name, value, img, count}
function breakdownChange(change) {
  let cents = Math.round(change * 100);
  const denominations = [
    { name: "$20 Bill", value: 2000, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/US_%2420_Series_2006_Obverse.jpg/250px-US_%2420_Series_2006_Obverse.jpg" },
    { name: "$10 Bill", value: 1000, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/US10dollarbill-Series_2004A.jpg/250px-US10dollarbill-Series_2004A.jpg" },
    { name: "$5 Bill", value: 500, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/US_%245_Series_2006_obverse.jpg/250px-US_%245_Series_2006_obverse.jpg" },
    { name: "$1 Bill", value: 100, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/US_one_dollar_bill%2C_obverse%2C_series_2009.jpg/250px-US_one_dollar_bill%2C_obverse%2C_series_2009.jpg" },
    { name: "Quarter", value: 25, img: "https://upload.wikimedia.org/wikipedia/en/thumb/0/0f/2022_Washington_quarter_obverse.jpeg/250px-2022_Washington_quarter_obverse.jpeg" },
    { name: "Dime", value: 10, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Dime_Obverse_13.png/250px-Dime_Obverse_13.png" },
    { name: "Nickel", value: 5, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/US_Nickel_2013_Rev.png/250px-US_Nickel_2013_Rev.png" },
    { name: "Penny", value: 1, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/US_One_Cent_Obv.png/250px-US_One_Cent_Obv.png" },
  ];

  const breakdown = [];

  for (let d of denominations) {
    const count = Math.floor(cents / d.value);
    if (count > 0) {
      breakdown.push({ ...d, count });
      cents %= d.value;
    }
  }

  return breakdown;
}

// animateNumber - counts up in cents then formats to $x.xx
function animateNumber(el, endValueCents) {
  let start = 0;
  const duration = 600; // ms
  const frameRate = 30;
  const totalFrames = Math.round((duration / 1000) * frameRate);
  let frame = 0;

  const easeOutQuad = (t) => t * (2 - t);
  const initial = 0;
  const change = endValueCents - initial;

  const ticker = setInterval(() => {
    frame++;
    const progress = Math.min(frame / totalFrames, 1);
    const eased = easeOutQuad(progress);
    const current = Math.round(initial + change * eased);
    el.textContent = `Change due: $${(current / 100).toFixed(2)}`;
    if (progress === 1) clearInterval(ticker);
  }, 1000 / frameRate);
}

// calculateChange - handles both test outputs and animated breakdown
function calculateChange() {
  const costEl = document.getElementById("amount-due");
  const paidEl = document.getElementById("amount-received");
  const result = document.getElementById("result");
  const list = document.getElementById("breakdown-list");

  list.innerHTML = "";
  result.textContent = "";

  const cost = parseFloat(costEl.value);
  const paid = parseFloat(paidEl.value);

  if (isNaN(cost) || isNaN(paid) || paid < cost) {
    if (result) result.textContent = "Please enter valid numbers.";
    return;
  }

  const change = paid - cost;
  const centsTotal = Math.round(change * 100);

  // Animate total
  if (result) animateNumber(result, centsTotal);

  // Animated breakdown
  const breakdown = breakdownChange(change);
  if (list && breakdown.length > 0) {
    breakdown.forEach((item, i) => {
      const li = document.createElement("li");
      li.classList.add("reset");
      li.style.animationDelay = `${i * 0.08}s`;
      li.innerHTML = `<img src="${item.img}" alt="${item.name}"><span>${item.count} × ${item.name}</span>`;
      list.appendChild(li);
      setTimeout(() => li.classList.remove("reset"), 20);
    });
  }

  // --- Test-required <p> outputs ---
  let remainingCents = centsTotal;

  const dollars = Math.floor(remainingCents / 100);
  remainingCents %= 100;
  const quarters = Math.floor(remainingCents / 25);
  remainingCents %= 25;
  const dimes = Math.floor(remainingCents / 10);
  remainingCents %= 10;
  const nickels = Math.floor(remainingCents / 5);
  remainingCents %= 5;
  const pennies = remainingCents;

  document.getElementById("dollars-output").textContent = dollars;
  document.getElementById("quarters-output").textContent = quarters;
  document.getElementById("dimes-output").textContent = dimes;
  document.getElementById("nickels-output").textContent = nickels;
  document.getElementById("pennies-output").textContent = pennies;
}

// Attach event listener
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("calculate-change");
  if (btn) btn.addEventListener("click", calculateChange);
});