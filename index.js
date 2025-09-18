const cards = document.querySelectorAll(".card");

    // 🍎🍌🍇🍒 8 pairs for 16 cards
    const emojis = ["🍎","🍌","🍇","🍒","🍓","🍑","🍍","🥝"];
    let shuffled = [...emojis, ...emojis].sort(() => Math.random() - 0.5);

    // assign emoji to cards (hidden)
    cards.forEach((card, index) => {
      card.dataset.emoji = shuffled[index];
    });

    let flipped = [];
    let lock = false;

    cards.forEach(card => {
      card.addEventListener("click", () => {
        if (lock || card.innerText !== "?") return; // prevent double click

        card.innerText = card.dataset.emoji;
        flipped.push(card);

        if (flipped.length === 2) {
          lock = true;
          setTimeout(() => {
            if (flipped[0].dataset.emoji === flipped[1].dataset.emoji) {
              // keep them open ✅
              flipped[0].style.backgroundColor = "green";
              flipped[1].style.backgroundColor = "green";
            } else {
              // hide again ❌
              flipped[0].innerText = "?";
              flipped[1].innerText = "?";
            }
            flipped = [];
            lock = false;
          }, 800);
        }
      });
    });