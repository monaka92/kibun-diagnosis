const results = {
  happy: "その元気を大切に！好きなことに取り組むと、さらに充実した一日になりそうです。",
  calm: "いい感じの落ち着きですね。読書や散歩など、自分のペースで過ごす時間がおすすめです。",
  tired: "今日は無理をしすぎず、ひと休み。好きな音楽を聴いたり、ゆっくり過ごしたりしてみよう。",
  excited: "新しいことに挑戦するチャンスかも！気になっていたことを、ひとつ始めてみよう。"
};

const moodButtons = document.querySelectorAll(".mood-button");
const resultMessage = document.querySelector(".result-message");
const resetButton = document.getElementById("reset");

moodButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedMood = button.dataset.mood;
    resultMessage.textContent = results[selectedMood];

    moodButtons.forEach((item) => {
      item.classList.remove("selected");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("selected");
    button.setAttribute("aria-pressed", "true");
  });
});

resetButton.addEventListener("click", () => {
  resultMessage.textContent = "気分を選ぶと、ここに結果が表示されます。";
  moodButtons.forEach((button) => {
    button.classList.remove("selected");
    button.setAttribute("aria-pressed", "false");
  });
});
