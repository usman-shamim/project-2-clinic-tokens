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
  rows.innerHTML = "";

  clinic.getTokens().forEach(function (token) {
    const row = document.createElement("tr");
    row.className = token.status;

    [String(token.token), token.name, token.phone, token.status].forEach(function (value) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    const action = document.createElement("td");
    if (token.status === "waiting") {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Cancel";
      button.dataset.token = token.token;
      action.appendChild(button);
    }
    row.appendChild(action);
    rows.appendChild(row);
  });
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
});

document.getElementById("call-next").addEventListener("click", function () {
  const result = clinic.callNext();
  if (!result.ok) return showMessage(result.error, false);

  saveTokens();
  render();
  showMessage("Now calling token " + result.token + ".", true);
});

document.getElementById("token-rows").addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (!button) return;

  const number = button.dataset.token;
  const result = clinic.cancel(number);
  if (!result.ok) return showMessage(result.error, false);

  saveTokens();
  render();
  showMessage("Token " + number + " cancelled.", true);
});

render();
