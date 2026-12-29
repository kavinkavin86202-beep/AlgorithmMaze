const LEVELS = [
  {
    title: "Maze 1: Turn Around the Wall",
    hint: "A wall blocks your path straight ahead—change direction to go around it.",
    timeLimit: 40,
    solution: ["RIGHT", "RIGHT", "DOWN", "DOWN", "LEFT", "DOWN", "DOWN"],
    grid: [
      ["S", ".", ".", "#", "#"],
      ["#", "#", ".", "#", "#"],
      ["#", ".", ".", "#", "#"],
      ["#", ".", "#", "#", "#"],
      ["#", "G", "#", "#", "#"],
    ],
  },
  {
    title: "Maze 2: Zig-Zag Walls",
    hint: "Walls block each straight line. Change direction at every corner.",
    timeLimit: 50,
    solution: ["RIGHT", "RIGHT", "DOWN", "DOWN", "LEFT", "DOWN", "DOWN"],
    grid: [
      ["S", ".", ".", "#", "#"],
      ["#", "#", ".", ".", "#"],
      ["#", ".", ".", "#", "#"],
      ["#", ".", "#", "#", "#"],
      ["#", "G", ".", ".", "#"],
    ],
  },
  {
    title: "Maze 3: Change All Directions",
    hint: "Use Right, Down, Left, and Up to navigate around the blocking walls.",
    timeLimit: 60,
    solution: ["RIGHT", "DOWN", "DOWN", "RIGHT", "RIGHT", "UP", "UP"],
    grid: [
      ["#", "#", "#", "#", "#"],
      ["S", ".", "#", "G", "#"],
      ["#", ".", "#", ".", "#"],
      ["#", ".", ".", ".", "#"],
      ["#", "#", "#", "#", "#"],
    ],
  },
  {
    title: "Maze 4: Longer Route",
    hint: "A longer 6×6 route with several turns. Try to reach the star in the fewest commands!",
    timeLimit: 80,
    solution: [
      "RIGHT", "RIGHT", "DOWN", "DOWN",
      "LEFT", "LEFT", "DOWN", "DOWN",
      "RIGHT", "RIGHT", "RIGHT", "RIGHT",
      "RIGHT", "DOWN",
    ],
    grid: [
      ["S", ".", ".", "#", "#", "#"],
      ["#", "#", ".", "#", "#", "#"],
      [".", ".", ".", "#", ".", "#"],
      ["P", "#", "#", "#", ".", "#"],
      [".", ".", ".", ".", ".", "."],
      ["#", "#", "#", "#", "#", "G"],
    ],
  },
  {
    title: "Maze 5: One Moving Gate",
    hint: "The gate switches between OPEN and CLOSED every step. Step through when it is OPEN!",
    timeLimit: 80,
    gate: { r: 2, c: 2 },
    solution: ["RIGHT", "RIGHT", "DOWN", "DOWN", "DOWN", "RIGHT", "RIGHT"],
    grid: [
      ["S", ".", ".", "#", "#"],
      ["#", "#", ".", "#", "#"],
      ["#", "#", "D", "#", "#"],
      ["#", "#", ".", ".", "G"],
      ["#", "#", "#", "#", "#"],
    ],
  },
  {
    title: "Maze 6: Two Moving Gates",
    hint: "Observe both gates (A and B) carefully! They move on opposite cycles—time each arrival.",
    timeLimit: 100,
    gates: {
      A: { initialOpen: true },
      B: { initialOpen: false },
    },
    solution: [
      "RIGHT", "RIGHT", "DOWN", "DOWN",
      "RIGHT", "DOWN", "DOWN", "RIGHT", "RIGHT",
    ],
    grid: [
      ["S", ".", ".", "#", "#", "#"],
      ["#", "#", "A", "#", "#", "#"],
      ["#", ".", ".", ".", "#", "#"],
      ["#", ".", "#", "B", "#", "#"],
      ["#", ".", "#", ".", ".", "G"],
      ["#", "#", "#", "#", "#", "#"],
    ],
  },
  {
    title: "Maze 7: Narrow Passages",
    hint: "Every corridor is one tile wide with several turns. Follow the dotted path carefully!",
    timeLimit: 120,
    solution: [
      "RIGHT", "RIGHT",
      "DOWN", "DOWN", "DOWN",
      "RIGHT", "RIGHT",
      "UP", "UP",
      "RIGHT", "RIGHT",
      "DOWN", "DOWN", "DOWN", "DOWN",
      "LEFT", "LEFT", "LEFT", "LEFT", "LEFT", "LEFT",
      "DOWN",
    ],
    grid: [
      ["S", ".", ".", "#", "#", "#", "#"],
      ["#", "#", ".", "#", ".", ".", "."],
      ["#", "#", ".", "#", ".", "#", "."],
      ["#", "#", ".", ".", "P", "#", "."],
      ["#", "#", "#", "#", "#", "#", "."],
      [".", ".", ".", ".", ".", ".", "."],
      ["G", "#", "#", "#", "#", "#", "#"],
    ],
  },
  {
    title: "Maze 8: Alternating Zigzag",
    hint: "Every step alternates direction: Right, Down, Right, Down all the way to the star!",
    timeLimit: 80,
    solution: [
      "RIGHT", "DOWN", "RIGHT", "DOWN",
      "RIGHT", "DOWN", "RIGHT", "DOWN",
      "RIGHT", "DOWN", "RIGHT", "DOWN",
    ],
    grid: [
      ["S", ".", "#", "#", "#", "#", "#"],
      ["#", ".", ".", "#", "#", "#", "#"],
      ["#", "#", ".", ".", "#", "#", "#"],
      ["#", "#", "#", ".", ".", "#", "#"],
      ["#", "#", "#", "#", ".", ".", "#"],
      ["#", "#", "#", "#", "#", ".", "."],
      ["#", "#", "#", "#", "#", "#", "G"],
    ],
  },
  {
    title: "Maze 9: Two Routes",
    hint: "Short top route (6 steps, 2 gates) OR longer bottom route (14 steps, no gates).",
    timeLimit: 100,
    budget: 16,
    gates: {
      A: { initialOpen: false },
      B: { initialOpen: false },
    },
    solution: ["RIGHT", "RIGHT", "RIGHT", "RIGHT", "RIGHT", "RIGHT"],
    grid: [
      ["S", ".", "A", ".", "B", ".", "G"],
      [".", "#", "#", "#", "#", "#", "."],
      [".", "#", "#", "#", "#", "#", "."],
      [".", "#", "#", "#", "#", "#", "."],
      [".", ".", ".", ".", ".", ".", "."],
    ],
  },
  {
    title: "Maze 10: Three Moving Gates",
    hint: "Three moving gates (A, B, C) guard the center. Follow the clear outer route around them!",
    timeLimit: 120,
    budget: 14,
    gates: {
      A: { initialOpen: true },
      B: { initialOpen: false },
      C: { initialOpen: true },
    },
    solution: [
      "RIGHT", "RIGHT", "RIGHT", "RIGHT", "RIGHT", "RIGHT",
      "DOWN", "DOWN", "DOWN", "DOWN", "DOWN", "DOWN",
    ],
    grid: [
      ["S", ".", ".", ".", ".", ".", "P"],
      [".", "#", "#", "#", "#", "#", "."],
      [".", ".", "A", ".", "B", ".", "."],
      [".", "#", "#", "#", "#", "#", "."],
      [".", ".", ".", "C", ".", ".", "."],
      [".", "#", "#", "#", "#", "#", "."],
      [".", ".", ".", ".", ".", ".", "G"],
    ],
  },
  {
    title: "Maze 11: Switch & Gate",
    hint: "Press the switch (K) first to unlock the gate (L) blocking the exit!",
    timeLimit: 100,
    budget: 17,
    hasSwitch: true,
    solution: [
      "RIGHT", "RIGHT", "RIGHT", "RIGHT",
      "LEFT", "LEFT", "LEFT", "LEFT",
      "DOWN", "DOWN", "DOWN",
      "RIGHT", "RIGHT", "RIGHT", "RIGHT",
    ],
    grid: [
      ["S", ".", ".", ".", "K", "#"],
      [".", "#", "#", "#", "#", "#"],
      [".", "#", "#", "#", "#", "#"],
      [".", ".", ".", "L", "G", "#"],
      ["#", "#", "#", "#", "#", "#"],
    ],
  },
  {
    title: "Maze 12: Two Switches",
    hint: "Activate BOTH switches (S1 and S2) to unlock the exit gate (L)!",
    timeLimit: 100,
    budget: 14,
    requiredSwitches: ["X", "Y"],
    solution: [
      "LEFT", "LEFT",
      "RIGHT", "RIGHT", "RIGHT", "RIGHT",
      "LEFT", "LEFT",
      "DOWN", "DOWN", "DOWN", "DOWN",
    ],
    grid: [
      ["X", ".", "S", ".", "Y", "#"],
      ["#", "#", ".", "#", "#", "#"],
      ["#", "#", ".", "#", "#", "#"],
      ["#", "#", "L", "#", "#", "#"],
      ["#", "#", "G", "#", "#", "#"],
    ],
  },
  {
    title: "Maze 13: Final Challenge",
    hint: "Press S1 & S2, save at the checkpoint (CHK), pass moving gates (A & B), then unlock L to reach the star!",
    timeLimit: 120,
    budget: 19,
    requiredSwitches: ["X", "Y"],
    gates: {
      A: { initialOpen: false },
      B: { initialOpen: false },
    },
    solution: [
      "LEFT", "LEFT",
      "RIGHT", "RIGHT", "RIGHT", "RIGHT",
      "LEFT", "LEFT",
      "DOWN", "DOWN",
      "RIGHT", "RIGHT", "RIGHT",
      "DOWN", "DOWN", "DOWN", "DOWN",
    ],
    grid: [
      ["X", ".", "S", ".", "Y", "#", "#"],
      ["#", "#", ".", "#", "#", "#", "#"],
      ["#", "#", "P", ".", "A", ".", "#"],
      ["#", "#", "#", "#", "#", "B", "#"],
      ["#", "#", "#", "#", "#", ".", "#"],
      ["#", "#", "#", "#", "#", "L", "#"],
      ["#", "#", "#", "#", "#", "G", "#"],
    ],
  },
  {
    title: "Maze 14: Master Maze",
    hint: "Faster gates (2s shift)! Hit S1 & S2, save at CHK, navigate the turns, and score high!",
    timeLimit: 110,
    gateInterval: 2,
    budget: 21,
    requiredSwitches: ["X", "Y"],
    gates: {
      A: { initialOpen: false },
      B: { initialOpen: false },
    },
    solution: [
      "LEFT", "LEFT",
      "RIGHT", "RIGHT", "RIGHT", "RIGHT",
      "LEFT", "LEFT",
      "DOWN", "DOWN",
      "RIGHT", "RIGHT", "RIGHT",
      "DOWN", "DOWN",
      "LEFT", "LEFT",
      "DOWN", "DOWN",
      "RIGHT", "RIGHT",
    ],
    grid: [
      ["X", ".", "S", ".", "Y", "#", "#"],
      ["#", "#", ".", "#", "#", "#", "#"],
      ["#", "#", "P", ".", "A", ".", "#"],
      ["#", "#", "#", "#", "#", "B", "#"],
      ["#", "#", "#", ".", ".", ".", "#"],
      ["#", "#", "#", ".", "#", "#", "#"],
      ["#", "#", "#", "L", ".", "G", "#"],
    ],
  },
];

const DIRECTIONS = {
  UP: { dr: -1, dc: 0, symbol: "↑", label: "Up" },
  DOWN: { dr: 1, dc: 0, symbol: "↓", label: "Down" },
  LEFT: { dr: 0, dc: -1, symbol: "←", label: "Left" },
  RIGHT: { dr: 0, dc: 1, symbol: "→", label: "Right" },
};

const state = {
  levelIndex: 0,
  robot: { r: 0, c: 0 },
  start: { r: 0, c: 0 },
  goal: { r: 0, c: 0 },
  checkpoint: null,
  switchPressed: false,
  pressedSwitches: new Set(),
  commands: [],
  visited: new Set(),
  stepIndex: 0,
  isRunning: false,
  pillStates: [],
  collisions: 0,
  hitWallKey: null,
  gateOpen: true,
  gateStates: {},
  gateWarning: false,
  gateCountdown: 3,
  timeLeft: 60,
  timerId: null,
  timeExpired: false,
  score: 0,
};

const mazeGridEl = document.getElementById("maze-grid");
const levelTitleEl = document.getElementById("level-title");
const levelHintEl = document.getElementById("level-hint");
const collisionCountEl = document.getElementById("collision-count");
const gateStatusEl = document.getElementById("gate-status");
const timerDisplayEl = document.getElementById("timer-display");
const scoreDisplayEl = document.getElementById("score-display");
const victoryOverlayEl = document.getElementById("victory-overlay");
const victoryScoreEl = document.getElementById("victory-score");
const victoryTimeEl = document.getElementById("victory-time");
const victoryCommandsEl = document.getElementById("victory-commands");
const victoryBumpsEl = document.getElementById("victory-bumps");
const replayBtn = document.getElementById("replay-btn");
const homeBtn = document.getElementById("home-btn");
const sequenceHintEl = document.getElementById("sequence-hint");
const useHintBtn = document.getElementById("use-hint-btn");
const commandQueueEl = document.getElementById("command-queue");
const commandCountEl = document.getElementById("command-count");
const statusBoxEl = document.getElementById("status-box");
const runBtn = document.getElementById("run-btn");
const stepBtn = document.getElementById("step-btn");
const checkpointBtn = document.getElementById("checkpoint-btn");
const resetBtn = document.getElementById("reset-btn");
const undoBtn = document.getElementById("undo-btn");
const clearBtn = document.getElementById("clear-btn");
const levelBtns = document.querySelectorAll(".level-btn");
const cmdBtns = document.querySelectorAll(".cmd-btn");

function cellKey(r, c) {
  return `${r},${c}`;
}

function loadLevel(index) {
  state.levelIndex = index;
  const level = LEVELS[index];

  levelTitleEl.textContent = level.title;
  levelHintEl.textContent = level.hint;
  sequenceHintEl.textContent = formatSequenceHint(level.solution);

  level.grid.forEach((row, r) => {
    row.forEach((cell, c) => {
      if (cell === "S") {
        state.start = { r, c };
      } else if (cell === "G") {
        state.goal = { r, c };
      }
    });
  });

  state.commands = [];
  state.pillStates = [];
  state.checkpoint = null;
  state.switchPressed = false;
  state.pressedSwitches = new Set();
  checkpointBtn.disabled = true;
  resetRobotPosition();
  updateLevelButtons();
  renderQueue();
  setStatus("Add commands to guide the robot from the blue tile to the gold star.", "idle");
}

function resetRobotPosition() {
  state.robot = { ...state.start };
  state.visited = new Set([cellKey(state.start.r, state.start.c)]);
  state.stepIndex = 0;
  state.collisions = 0;
  state.hitWallKey = null;
  state.gateOpen = !LEVELS[state.levelIndex].gate;
  state.gateStates = {};
  const level = LEVELS[state.levelIndex];
  if (level.gates) {
    Object.entries(level.gates).forEach(([key, cfg]) => {
      state.gateStates[key] = cfg.initialOpen;
    });
  }
  state.timeExpired = false;
  state.gateWarning = false;
  state.gateCountdown = LEVELS[state.levelIndex].gateInterval ?? 3;
  state.pillStates = state.commands.map(() => "");
  startTimer();
  updateCollisionBadge();
  updateGateBadge();
  renderMaze();
  renderQueue();
}

function stopTimer() {
  if (state.timerId !== null) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function updateTimerDisplay() {
  timerDisplayEl.textContent = `Time: ${formatTime(state.timeLeft)}`;
  timerDisplayEl.classList.toggle("low", state.timeLeft <= 15);
}

function startTimer() {
  stopTimer();
  state.timeLeft = LEVELS[state.levelIndex].timeLimit;
  updateTimerDisplay();
  state.timerId = setInterval(() => {
    if (state.timeLeft <= 0) {
      stopTimer();
      state.timeExpired = true;
      setStatus("Time's up! No worries—press Reset Robot to try again with a fresh timer.", "warn");
      return;
    }
    state.timeLeft -= 1;
    updateTimerDisplay();

    const level = LEVELS[state.levelIndex];
    if (level.gate || level.gates) {
      state.gateCountdown -= 1;
      if (state.gateCountdown === 1) {
        state.gateWarning = true;
        updateGateBadge();
        renderMaze();
      } else if (state.gateCountdown <= 0) {
        state.gateWarning = false;
        state.gateCountdown = level.gateInterval ?? 3;
        toggleLevelGates(level);
        updateGateBadge();
        renderMaze();
      }
    }
  }, 1000);
}

function toggleLevelGates(level) {
  if (level.gate) {
    state.gateOpen = !state.gateOpen;
  }
  if (level.gates) {
    Object.keys(level.gates).forEach((k) => {
      state.gateStates[k] = !state.gateStates[k];
    });
  }
}

function updateGateBadge() {
  const level = LEVELS[state.levelIndex];
  const warnSuffix = state.gateWarning ? " — ⚠ Shifting soon!" : "";
  if (level.gates) {
    gateStatusEl.hidden = false;
    const parts = Object.keys(level.gates).map((k) => {
      const open = state.gateStates[k];
      return `${k}: ${open ? "OPEN" : "SHUT"}`;
    });
    const anyClosed = Object.values(state.gateStates).some((open) => !open);
    gateStatusEl.classList.toggle("closed", anyClosed || state.gateWarning);
    gateStatusEl.textContent = `Gates (${parts.join(" | ")})${warnSuffix}`;
    return;
  }
  if (!level.gate) {
    gateStatusEl.hidden = true;
    return;
  }
  gateStatusEl.hidden = false;
  gateStatusEl.classList.toggle("closed", !state.gateOpen || state.gateWarning);
  gateStatusEl.textContent = state.gateOpen
    ? `Gate: OPEN${warnSuffix || " (next: CLOSED)"}`
    : `Gate: CLOSED${warnSuffix || " (next: OPEN)"}`;
}

function formatSequenceHint(solution) {
  return solution.map((dir) => `${DIRECTIONS[dir].symbol} ${DIRECTIONS[dir].label}`).join("  →  ");
}

function updateCollisionBadge() {
  collisionCountEl.textContent = `Wall bumps: ${state.collisions}`;
}

function updateLevelButtons() {
  levelBtns.forEach((btn) => {
    const isActive = Number(btn.dataset.level) === state.levelIndex;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function setStatus(message, type = "idle") {
  statusBoxEl.textContent = message;
  statusBoxEl.className = "status-box";
  if (type === "success") statusBoxEl.classList.add("status-success");
  if (type === "warn") statusBoxEl.classList.add("status-warn");
}

function setControlsDisabled(disabled) {
  cmdBtns.forEach((b) => (b.disabled = disabled));
  levelBtns.forEach((b) => (b.disabled = disabled));
  runBtn.disabled = disabled;
  stepBtn.disabled = disabled;
  undoBtn.disabled = disabled;
  clearBtn.disabled = disabled;
  resetBtn.disabled = disabled;
  useHintBtn.disabled = disabled;
}

function isExitGateUnlocked(level = LEVELS[state.levelIndex]) {
  if (level.requiredSwitches) {
    return level.requiredSwitches.every((sw) => state.pressedSwitches.has(sw));
  }
  return state.switchPressed;
}

function renderMaze(bumped = false) {
  const level = LEVELS[state.levelIndex];
  const rows = level.grid.length;
  const cols = level.grid[0].length;

  mazeGridEl.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
  mazeGridEl.innerHTML = "";

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tile = level.grid[r][c];
      const cellEl = document.createElement("div");
      cellEl.className = "cell";
      cellEl.setAttribute("role", "gridcell");

      if (tile === "#") {
        cellEl.classList.add("cell-wall");
        if (state.hitWallKey === cellKey(r, c)) {
          cellEl.classList.add("hit");
        }
        cellEl.setAttribute("aria-label", "Wall");
      } else {
        cellEl.classList.add("cell-path");
        if (tile === ".") {
          cellEl.classList.add("has-dot");
        }
        if (tile === "S") {
          cellEl.classList.add("cell-start");
          cellEl.setAttribute("aria-label", "Start tile");
        } else if (tile === "D") {
          cellEl.classList.add("cell-gate", state.gateOpen ? "open" : "closed");
          if (state.gateWarning) cellEl.classList.add("warning");
          cellEl.textContent = state.gateOpen ? "OPEN" : "SHUT";
          cellEl.setAttribute("aria-label", state.gateOpen ? "Moving gate open" : "Moving gate closed");
        } else if (tile === "A" || tile === "B" || tile === "C") {
          const isOpen = Boolean(state.gateStates[tile]);
          cellEl.classList.add("cell-gate", isOpen ? "open" : "closed");
          if (state.gateWarning) cellEl.classList.add("warning");
          cellEl.textContent = `${tile}:${isOpen ? "ON" : "NO"}`;
          cellEl.setAttribute("aria-label", `Gate ${tile} ${isOpen ? "open" : "closed"}`);
        } else if (tile === "P") {
          const isReached = state.checkpoint && state.checkpoint.r === r && state.checkpoint.c === c;
          cellEl.classList.add("cell-checkpoint");
          if (isReached) cellEl.classList.add("reached");
          cellEl.textContent = isReached ? "SAVED" : "CHK";
          cellEl.setAttribute("aria-label", isReached ? "Checkpoint saved" : "Checkpoint tile");
        } else if (tile === "K") {
          cellEl.classList.add("cell-switch");
          if (state.switchPressed) cellEl.classList.add("active");
          cellEl.textContent = state.switchPressed ? "ON" : "SW";
          cellEl.setAttribute("aria-label", state.switchPressed ? "Switch pressed" : "Switch");
        } else if (tile === "X" || tile === "Y") {
          const isOn = state.pressedSwitches.has(tile);
          const label = tile === "X" ? "S1" : "S2";
          cellEl.classList.add("cell-switch");
          if (isOn) cellEl.classList.add("active");
          cellEl.textContent = isOn ? `${label}:ON` : label;
          cellEl.setAttribute("aria-label", `Switch ${label} ${isOn ? "active" : "inactive"}`);
        } else if (tile === "L") {
          const unlocked = isExitGateUnlocked(level);
          cellEl.classList.add("cell-gate", unlocked ? "open" : "closed");
          cellEl.textContent = unlocked ? "OPEN" : "LOCK";
          cellEl.setAttribute("aria-label", unlocked ? "Switch gate open" : "Switch gate locked");
        } else if (tile === "G") {
          cellEl.classList.add("cell-goal");
          cellEl.setAttribute("aria-label", "Goal star");
          const star = document.createElement("span");
          star.className = "star-icon";
          star.textContent = "★";
          cellEl.appendChild(star);
        }

        if (state.visited.has(cellKey(r, c)) && tile !== "G") {
          cellEl.classList.add("visited");
        }
      }

      if (state.robot.r === r && state.robot.c === c) {
        const robot = document.createElement("div");
        robot.className = bumped ? "robot bump" : "robot";
        robot.textContent = "R";
        robot.setAttribute("aria-label", "Robot");
        cellEl.appendChild(robot);
      }

      mazeGridEl.appendChild(cellEl);
    }
  }
}

function getCommandBudget(level = LEVELS[state.levelIndex]) {
  return level.budget ?? level.solution.length + 2;
}

function renderQueue() {
  const count = state.commands.length;
  const level = LEVELS[state.levelIndex];
  const target = level.solution.length;
  const budget = getCommandBudget(level);
  commandCountEl.textContent = `Budget: ${count} / ${budget} (Target: ${target})`;
  commandCountEl.classList.toggle("budget-full", count >= budget);
  commandQueueEl.innerHTML = "";

  if (count === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-msg";
    empty.textContent = "Click the arrows above (or press arrow keys) to add commands.";
    commandQueueEl.appendChild(empty);
    return;
  }

  state.commands.forEach((dir, idx) => {
    const info = DIRECTIONS[dir];
    const li = document.createElement("li");
    li.className = "cmd-pill";
    if (state.pillStates[idx]) {
      li.classList.add(state.pillStates[idx]);
    }
    li.textContent = `${idx + 1}. ${info.symbol} ${info.label}`;
    commandQueueEl.appendChild(li);
  });
}

function addCommand(dir) {
  if (state.isRunning) return;
  if (!DIRECTIONS[dir]) return;
  const budget = getCommandBudget();
  if (state.commands.length >= budget) {
    setStatus(
      `Command budget reached (${budget}/${budget})! Undo a command or clear to plan a more efficient route.`,
      "warn"
    );
    return;
  }
  state.commands.push(dir);
  state.pillStates.push("");
  renderQueue();
  const remaining = budget - state.commands.length;
  setStatus(
    `Added ${DIRECTIONS[dir].label}. ${remaining} ${remaining === 1 ? "command" : "commands"} left in budget.`,
    "idle"
  );
}

function undoCommand() {
  if (state.isRunning || state.commands.length === 0) return;
  const removed = state.commands.pop();
  state.pillStates.pop();
  resetRobotPosition();
  setStatus(`Removed ${DIRECTIONS[removed].label}.`, "idle");
}

function clearCommands() {
  if (state.isRunning) return;
  state.commands = [];
  state.pillStates = [];
  state.checkpoint = null;
  state.switchPressed = false;
  state.pressedSwitches = new Set();
  checkpointBtn.disabled = true;
  resetRobotPosition();
  setStatus("Cleared all commands. Start a fresh route whenever you're ready.", "idle");
}

function executeNextStep() {
  if (state.commands.length === 0) {
    setStatus("Add at least one directional command first.", "warn");
    return { done: true, success: false };
  }

  if (state.stepIndex >= state.commands.length) {
    setStatus("End of command list. Reset Robot or add more commands.", "warn");
    return { done: true, success: false };
  }

  const idx = state.stepIndex;
  const dir = state.commands[idx];
  const info = DIRECTIONS[dir];
  const level = LEVELS[state.levelIndex];
  const nr = state.robot.r + info.dr;
  const nc = state.robot.c + info.dc;

  state.pillStates = state.pillStates.map((s, i) => (i === idx ? "active" : s));
  renderQueue();

  const outOfBounds = nr < 0 || nc < 0 || nr >= level.grid.length || nc >= level.grid[0].length;
  const targetTile = outOfBounds ? null : level.grid[nr][nc];
  const hitWall = outOfBounds || targetTile === "#";
  const hitClosedGate =
    (targetTile === "D" && !state.gateOpen) ||
    (targetTile === "L" && !isExitGateUnlocked(level)) ||
    ((targetTile === "A" || targetTile === "B" || targetTile === "C") && !state.gateStates[targetTile]);

  if (hitWall || hitClosedGate) {
    state.collisions += 1;
    state.hitWallKey = outOfBounds ? null : cellKey(nr, nc);
    state.pillStates[idx] = "error";
    updateCollisionBadge();
    renderMaze(true);
    renderQueue();
    setStatus(
      hitClosedGate
        ? `Step ${idx + 1} (${info.label}) hit the CLOSED gate! Time your moves so the gate is OPEN when you arrive.`
        : `Wall collision on step ${idx + 1} (${info.label})! The robot stayed on its safe tile. Try changing direction.`,
      "warn"
    );
    return { done: true, success: false };
  }

  state.hitWallKey = null;
  state.robot = { r: nr, c: nc };
  state.visited.add(cellKey(nr, nc));
  state.pillStates[idx] = "done";
  state.stepIndex += 1;

  if (targetTile === "P") {
    state.checkpoint = { r: nr, c: nc };
    checkpointBtn.disabled = false;
  }
  if (targetTile === "K" && !state.switchPressed) {
    state.switchPressed = true;
  }
  let justUnlockedBoth = false;
  if (targetTile === "X" || targetTile === "Y") {
    state.pressedSwitches.add(targetTile);
    justUnlockedBoth = isExitGateUnlocked(level);
  }

  if (level.gate) {
    state.gateOpen = !state.gateOpen;
    updateGateBadge();
  }
  if (level.gates) {
    Object.keys(level.gates).forEach((k) => {
      state.gateStates[k] = !state.gateStates[k];
    });
    updateGateBadge();
  }

  renderMaze();
  renderQueue();

  if (nr === state.goal.r && nc === state.goal.c) {
    stopTimer();
    const target = level.solution.length;
    const budget = getCommandBudget(level);
    const timeBonus = state.timeLeft * 5;
    const efficiencyBonus = Math.max(0, (budget - state.stepIndex) * 25);
    state.score = 100 + timeBonus + efficiencyBonus;
    scoreDisplayEl.textContent = `Score: ${state.score}`;
    if (state.stepIndex <= target) {
      setStatus(
        `Efficient route! Reached the star in ${state.stepIndex} commands (target: ${target}). Score: ${state.score}!`,
        "success"
      );
    } else {
      setStatus(
        `Goal reached in ${state.stepIndex} commands! Score: ${state.score}. Try ${target} commands for an even higher score!`,
        "success"
      );
    }
    if (state.levelIndex === LEVELS.length - 1) {
      victoryScoreEl.textContent = String(state.score);
      victoryTimeEl.textContent = formatTime(state.timeLeft);
      victoryCommandsEl.textContent = String(state.stepIndex);
      victoryBumpsEl.textContent = String(state.collisions);
      victoryOverlayEl.hidden = false;
    }
    return { done: true, success: true };
  }

  setStatus(
    targetTile === "P"
      ? "Checkpoint reached! Progress saved—you can now use Restart from Checkpoint."
      : targetTile === "K"
        ? "Switch pressed! The locked gate (L) is now OPEN—head to the star!"
        : targetTile === "X" || targetTile === "Y"
          ? justUnlockedBoth
            ? "Both switches activated! The exit gate (L) is now OPEN!"
            : `Switch ${targetTile === "X" ? "S1" : "S2"} activated (${state.pressedSwitches.size}/2). Activate the other switch to unlock the exit!`
          : `Moved ${info.label}.`,
    targetTile === "P" || targetTile === "K" || targetTile === "X" || targetTile === "Y" ? "success" : "idle"
  );
  return { done: false, success: false };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runAllCommands() {
  if (state.isRunning) return;
  if (state.commands.length === 0) {
    setStatus("Add at least one directional command first.", "warn");
    return;
  }

  state.isRunning = true;
  setControlsDisabled(true);
  resetRobotPosition();
  setStatus("Running your commands...", "idle");

  let result = { done: false, success: false };
  for (let i = 0; i < state.commands.length; i++) {
    await sleep(360);
    result = executeNextStep();
    if (result.done) break;
  }

  if (!result.done && !result.success) {
    setStatus("You stopped before the star. Add a few more commands and try again!", "warn");
  }

  state.isRunning = false;
  setControlsDisabled(false);
}

levelBtns.forEach((btn) => {
  btn.addEventListener("click", () => loadLevel(Number(btn.dataset.level)));
});

cmdBtns.forEach((btn) => {
  btn.addEventListener("click", () => addCommand(btn.dataset.dir));
});

undoBtn.addEventListener("click", undoCommand);
clearBtn.addEventListener("click", clearCommands);
resetBtn.addEventListener("click", () => {
  if (state.isRunning) return;
  resetRobotPosition();
  setStatus("Robot moved back to the start tile.", "idle");
});
checkpointBtn.addEventListener("click", () => {
  if (state.isRunning || !state.checkpoint) return;
  state.robot = { ...state.checkpoint };
  state.stepIndex = 0;
  state.hitWallKey = null;
  state.pillStates = state.commands.map(() => "");
  renderMaze();
  renderQueue();
  setStatus("Restarted from your saved checkpoint! Keep going from here.", "idle");
});
stepBtn.addEventListener("click", () => {
  if (state.isRunning) return;
  executeNextStep();
});
runBtn.addEventListener("click", runAllCommands);
useHintBtn.addEventListener("click", () => {
  if (state.isRunning) return;
  const level = LEVELS[state.levelIndex];
  state.commands = [...level.solution];
  resetRobotPosition();
  setStatus("Hint sequence loaded! Press Step Once or Run Commands to watch each turn.", "idle");
});
replayBtn.addEventListener("click", () => {
  victoryOverlayEl.hidden = true;
  loadLevel(state.levelIndex);
});
homeBtn.addEventListener("click", () => {
  victoryOverlayEl.hidden = true;
  loadLevel(0);
});

document.addEventListener("keydown", (event) => {
  if (state.isRunning) return;
  const keyMap = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT",
  };

  if (keyMap[event.key]) {
    event.preventDefault();
    addCommand(keyMap[event.key]);
  } else if (event.key === "Backspace") {
    undoCommand();
  } else if (event.key === "Enter" && event.target.tagName !== "BUTTON") {
    runAllCommands();
  }
});

loadLevel(0);
