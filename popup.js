chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const tabId = tabs[0].id.toString();

  chrome.storage.local.get([tabId], (result) => {
    const data = result[tabId];
    const badge = document.getElementById("status-badge");
    const domainEl = document.getElementById("domain-name");
    const listEl = document.getElementById("reasons-list");

    if (!data) {
      badge.textContent = "No Data";
      domainEl.textContent = "Ανανέωσε τη σελίδα για σάρωση.";
      return;
    }

    domainEl.textContent = `Target: ${data.url}`;

    if (data.score >= 50) {
      badge.textContent = `High Risk (${data.score}/100)`;
      badge.className = "badge danger";
    } else if (data.score > 0) {
      badge.textContent = `Suspicious (${data.score}/100)`;
      badge.className = "badge warn";
    } else {
      badge.textContent = "Safe (0/100)";
      badge.className = "badge safe";
    }

    if (data.reasons.length === 0) {
      listEl.innerHTML = "<li>Δεν εντοπίστηκαν ύποπτα μοτίβα.</li>";
    } else {
      listEl.innerHTML = data.reasons.map((r) => `<li>${r}</li>`).join("");
    }
  });
});