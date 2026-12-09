(function () {
  var WA = "61493751564";
  var labels = { screen: "Screen replacement", battery: "Battery replacement", backGlass: "Back glass replacement" };
  var modelSel = document.getElementById("quote-model");
  var repairSel = document.getElementById("quote-repair");
  var result = document.getElementById("quote-result");
  var waBtn = document.getElementById("quote-whatsapp");

  Object.keys(window.NO8_PRICES || {}).forEach(function (m) {
    var o = document.createElement("option");
    o.value = m; o.textContent = m;
    modelSel.appendChild(o);
  });

  function updateQuote() {
    var model = modelSel.value, repair = repairSel.value;
    var price = window.NO8_PRICES && window.NO8_PRICES[model] ? window.NO8_PRICES[model][repair] : null;
    var warranty = window.NO8_WARRANTY ? " · " + window.NO8_WARRANTY : "";
    if (price) {
      result.innerHTML = model + " " + labels[repair].toLowerCase() + ": <strong>$" + price + "</strong>" + warranty;
    } else {
      result.innerHTML = model + " " + labels[repair].toLowerCase() + ": <strong>message us for today's price</strong>" + warranty;
    }
    var msg = "Hi No 8 Vault, I'd like a quote for " + labels[repair].toLowerCase() + " for my " + model + "." +
      (price ? " Your website shows $" + price + ". Is that available today?" : " What is the price and how long does it take?");
    waBtn.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg);
  }
  modelSel.addEventListener("change", updateQuote);
  repairSel.addEventListener("change", updateQuote);
  updateQuote();

  document.querySelectorAll("[data-repair]").forEach(function (a) {
    a.addEventListener("click", function () {
      repairSel.value = a.getAttribute("data-repair");
      updateQuote();
    });
  });

  document.getElementById("book-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = new FormData(e.target);
    var msg = "Hi No 8 Vault, I'm " + f.get("name") + ". I'd like to book: " + f.get("repair") +
      " for " + f.get("model") + (f.get("when") ? ". Preferred time: " + f.get("when") : "") + ".";
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(msg), "_blank");
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
