let N = 4;
let board = [];
let actions = [];
let index = 0;

const popup = document.getElementById("popup");

/* START */
function begin() {
  N = parseInt(document.getElementById("matrixSize").value);
  document.getElementById("startPage").style.display = "none";
  document.getElementById("mainPage").style.display = "block";
  board = Array(N).fill(-1);
  createBoards();
}

/* CREATE BOARDS */
function createBoards() {
  ["boardCorrect", "boardWrong"].forEach(id => {
    const b = document.getElementById(id);
    b.innerHTML = "";
    b.style.gridTemplateColumns = `repeat(${N}, 70px)`;

    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        const cell = document.createElement("div");
        cell.className = "cell";
        if ((r + c) % 2) cell.classList.add("dark");
        b.appendChild(cell);
      }
    }
  });
}

/* DRAW BOARD */
function draw(state, id) {
  const cells = document.getElementById(id).querySelectorAll(".cell");
  cells.forEach(c => c.textContent = "");
  state.forEach((col, row) => {
    if (col !== -1) cells[row * N + col].textContent = "👑";
  });
}

/* CELEBRATION */
function celebrate() {
  const c = document.getElementById("celebrate");
  const end = Date.now() + 3000;

  function drop() {
    if (Date.now() > end) return c.innerHTML = "";
    const e = document.createElement("div");
    e.className = "confetti";
    e.textContent = ["🎉","🎈","🎀","✨"][Math.floor(Math.random()*4)];
    e.style.left = Math.random()*100 + "%";
    c.appendChild(e);
    setTimeout(drop, 1000);
  }
  drop();
}

/* SAFETY CHECK WITH REASON */
function getReason(row, col) {
  for (let i = 0; i < row; i++) {
    if (board[i] === col) return "❌ Another queen is in this column";
    if (Math.abs(board[i] - col) === row - i)
      return "❌ Queen can attack diagonally";
  }
  return null;
}

/* SOLVE + STORE STEPS */
function solve(row) {
  if (row === N) {
    actions.push({
      c: [...board],
      w: [...board],
      msg: "🎉 All queens placed safely!",
      ok: true
    });
    return;
  }

  for (let col = 0; col < N; col++) {
    const reason = getReason(row, col);

    if (reason === null) {
      board[row] = col;
      actions.push({
        c: [...board],
        w: [...board],
        msg: "✅ Safe place, queen placed",
        ok: true
      });
      solve(row + 1);
      board[row] = -1;
    } else {
      const wrong = [...board];
      wrong[row] = col;
      actions.push({
        c: [...board],
        w: wrong,
        msg: reason,
        ok: false
      });
    }
  }
}

/* START VISUALIZATION */
function start() {
  actions = [];
  index = 0;
  board = Array(N).fill(-1);
  popup.textContent = "Click Next to proceed";
  solve(0);
}

/* NEXT STEP */
function nextStep() {
  if (index >= actions.length) {
    document.getElementById("mainPage").style.display = "none";
    document.getElementById("endPage").style.display = "block";
    celebrate();
    return;
  }

  draw(actions[index].c, "boardCorrect");
  draw(actions[index].w, "boardWrong");

  popup.textContent = actions[index].msg;
  popup.style.color = actions[index].ok ? "#d81b60" : "#c62828";

  if (actions[index].ok) celebrate();
  index++;
}
