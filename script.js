const generateBtn = document.getElementById("generateButton");
const resetBtn = document.getElementById("resetButton");
const spellArea = document.getElementById("spellArea");
const ingredientsList = document.getElementById("ingredientsList");

let timer;

generateBtn.addEventListener("click", function () {
  clearInterval(timer);
  let count = 3;
  spellArea.textContent = count;
  spellArea.style.backgroundColor = "#0d0b0c";

  timer = setInterval(function () {
    count--;

    if (count > 0) {
      spellArea.textContent = count;
    } else {
      clearInterval(timer);

      // Randomly select an ingredient from ingredientsList
      const items = ingredientsList.getElementsByTagName("li");
      const randomIndex = Math.floor(Math.random() * items.length);
      spellArea.textContent = items[randomIndex].textContent;

      // Dark fantasy / Soulsborne arcane colors
      const colors = [
        "#591111", // Blood Echo Crimson
        "#132a4a", // Moonlight Greatsword Blue
        "#2b1442", // Eldritch Arcane Violet
        "#173826", // Blighttown Poison Green
        "#5c3a12"  // Ember Gold
      ];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      spellArea.style.backgroundColor = randomColor;
    }
  }, 1000);
});

resetBtn.addEventListener("click", function () {
  clearInterval(timer);
  spellArea.textContent = "";
  spellArea.style.backgroundColor = "#0d0b0c";
});
