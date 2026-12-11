function refuse(error) {
  return { ok: false, error: error };
}

function digitsOf(phone) {
  return String(phone).replace(/\D/g, "");
}

function createClinic(options) {
  const settings = options || {};
  const limit = settings.limit === undefined ? 20 : settings.limit;
  const tokens = (Array.isArray(settings.tokens) ? settings.tokens : []).map(function (t) {
    return { token: t.token, name: t.name, phone: t.phone, status: t.status };
  });

  function nextTokenNumber() {
    return tokens.reduce(function (highest, t) {
      return t.token > highest ? t.token : highest;
    }, 0) + 1;
  }

  function countedTokens() {
    return tokens.filter(function (t) { return t.status !== "cancelled"; });
  }

  function book(input) {
    const name = String((input && input.name) || "").trim();
    const phone = String((input && input.phone) || "").trim();
    const digits = digitsOf(phone);

    if (!name) return refuse("Please enter a name.");
    if (!phone) return refuse("Please enter a phone number.");
    if (!digits) return refuse("Please enter a valid phone number.");

    const waiting = tokens.find(function (t) {
      return t.status === "waiting" && digitsOf(t.phone) === digits;
    });
    if (waiting) return refuse("That phone already has token " + waiting.token + ".");
    if (countedTokens().length >= limit) return refuse("The clinic is full for today.");

    const token = { token: nextTokenNumber(), name: name, phone: phone, status: "waiting" };
    tokens.push(token);
    return { ok: true, token: token.token };
  }

  function cancel(number) {
    const token = tokens.find(function (t) { return t.token === Number(number); });
    if (!token) return refuse("That token does not exist.");
    if (token.status !== "waiting") return refuse("Token " + token.token + " is already " + token.status + ".");
    token.status = "cancelled";
    return { ok: true };
  }

  function callNext() {
    const waiting = tokens.filter(function (t) { return t.status === "waiting"; });
    if (!waiting.length) return refuse("Nobody is waiting.");
    const next = waiting.reduce(function (lowest, t) { return t.token < lowest.token ? t : lowest; });
    next.status = "called";
    return { ok: true, token: next.token };
  }

  function deleteToken(number) {
    const index = tokens.findIndex(function (t) { return t.token === Number(number); });
    if (index === -1) return refuse("That token does not exist.");
    if (tokens[index].status !== "cancelled") return refuse("Only a cancelled token can be deleted.");
    tokens.splice(index, 1);
    return { ok: true };
  }

  function getTokens() {
    return tokens.map(function (t) {
      return { token: t.token, name: t.name, phone: t.phone, status: t.status };
    });
  }

  return { book: book, cancel: cancel, deleteToken: deleteToken, callNext: callNext, getTokens: getTokens };
}
