const STORAGE_KEY = "clinic-tokens-v1";

function loadTokens() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

const clinic = createClinic({ limit: 20, tokens: loadTokens() });

function saveTokens() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clinic.getTokens()));
}

function showMessage(text, ok) {
  const box = document.getElementById("message");
  box.textContent = text;
  box.className = ok ? "ok" : "error";
}

function render() {
  const rows = document.getElementById("token-rows");
  const tokens = clinic.getTokens();
  rows.innerHTML = "";

  if (!tokens.length) {
    const row = document.createElement("tr");
    row.className = "empty";
    const cell = document.createElement("td");
    cell.colSpan = 5;
    cell.textContent = "No patients yet. Book the first token to start the queue.";
    row.appendChild(cell);
    rows.appendChild(row);
    return;
  }

  tokens.forEach(function (token) {
    const row = document.createElement("tr");
    row.className = token.status;

    [String(token.token), token.name, token.phone, token.status].forEach(function (value, index) {
      const cell = document.createElement("td");
      cell.textContent = value;
      if (index === 0) cell.className = "num";
      row.appendChild(cell);
    });

    const action = document.createElement("td");
    action.className = "actions";
    if (token.status === "waiting" || token.status === "cancelled") {
      const isDelete = token.status === "cancelled";
      const button = document.createElement("button");
      button.type = "button";
      button.className = isDelete ? "danger" : "";
      button.textContent = isDelete ? "Delete" : "Cancel";
      button.dataset.token = token.token;
      button.dataset.action = isDelete ? "delete" : "cancel";
      action.appendChild(button);
    }
    row.appendChild(action);
    rows.appendChild(row);
  });
}

function focusNextAction() {
  const nextButton = document.querySelector("#token-rows button");
  (nextButton || document.getElementById("call-next")).focus();
}

document.getElementById("book-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name");
  const phone = document.getElementById("phone");
  const result = clinic.book({ name: name.value, phone: phone.value });
  if (!result.ok) return showMessage(result.error, false);

  name.value = "";
  phone.value = "";
  saveTokens();
  render();
  showMessage("Token " + result.token + " booked.", true);
  name.focus();
});

document.getElementById("call-next").addEventListener("click", function () {
  const result = clinic.callNext();
  if (!result.ok) return showMessage(result.error, false);

  saveTokens();
  render();
  showMessage("Now calling token " + result.token + ".", true);
  focusNextAction();
});

document.getElementById("token-rows").addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (!button) return;

  const number = button.dataset.token;
  const action = button.dataset.action;
  const result = action === "delete" ? clinic.deleteToken(number) : clinic.cancel(number);
  if (!result.ok) return showMessage(result.error, false);

  saveTokens();
  render();
  showMessage("Token " + number + (action === "delete" ? " deleted." : " cancelled."), true);
  focusNextAction();
});

render();
