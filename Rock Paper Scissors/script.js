const score = {
        player: 0,
        computer: 0
      };
      const areaElem = document.querySelector('.area');

      // Initialize the score display on page load
      updateDisplay('Make your move!');

      function playGame(playerChoice) {
        const computerChoice = computerPlay();
        const outcome = rps(computerChoice, playerChoice);
        const message = result(outcome);

        if (outcome === 1) {
          score.player++;
        } else if (outcome === 0) {
          score.computer++;
        }

        updateDisplay(`Your choice: ${playerChoice}<img class="emoji" src="${playerChoice}-emoji.png"><br>Computer choice: ${computerChoice} <img class="emoji" src="${computerChoice}-emoji.png"><br><br><strong>${message}</strong>`);
      }

      function resetScore() {
        score.player = 0;
        score.computer = 0;
        updateDisplay('Score reset to 0.');
      }

      function updateDisplay(statusMessage) {
        areaElem.innerHTML = `
          ${statusMessage}<br><br>
          Player: ${score.player}<br>
          Computer: ${score.computer}
        `;
      }

      function computerPlay() {
        const randomNumber = Math.random();
        if (randomNumber < 1 / 3) return 'rock';
        if (randomNumber < 2 / 3) return 'paper';
        return 'scissors';
      }

      function rps(cc, pc) {
        if (cc === pc) return 2; // Tie
        if (
          (pc === 'rock' && cc === 'scissors') ||
          (pc === 'paper' && cc === 'rock') ||
          (pc === 'scissors' && cc === 'paper')
        ) {
          return 1; // Player wins
        }
        return 0; // Computer wins
      }

      function result(num) {
        if (num === 0) return 'You Lose!';
        if (num === 1) return 'You Won!';
        return 'Tie!';
      }