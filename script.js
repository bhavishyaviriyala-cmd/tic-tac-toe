const statusText = document.getElementById('statusText');
const restartButton = document.getElementById('restartButton');
const cells = Array.from(document.querySelectorAll('.cell'));

let board;
let currentPlayer;
let gameActive;

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function initializeGame() {
  board = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = 'X';
  gameActive = true;
  statusText.textContent = `Current turn: ${currentPlayer}`;
  cells.forEach(cell => {
    cell.textContent = '';
    cell.disabled = false;
  });
}

function handleCellClick(event) {
  const clickedCell = event.target;
  const index = Number(clickedCell.dataset.index);

  if (!gameActive || board[index] !== '') {
    return;
  }

  board[index] = currentPlayer;
  clickedCell.textContent = currentPlayer;
  clickedCell.disabled = true;

  if (checkWinner()) {
    statusText.textContent = `Winner: ${currentPlayer}`;
    gameActive = false;
    return;
  }

  if (checkDraw()) {
    statusText.textContent = 'Draw! No winner';
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `Current turn: ${currentPlayer}`;
}

function checkWinner() {
  return winningCombinations.some(combination => {
    const [a, b, c] = combination;
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });
}

function checkDraw() {
  return board.every(cell => cell !== '');
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartButton.addEventListener('click', initializeGame);

initializeGame();
