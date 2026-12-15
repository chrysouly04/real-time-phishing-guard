const PROTECTED_BRANDS = [
  "google.com", "paypal.com", "microsoft.com", "apple.com",
  "amazon.com", "netflix.com", "instagram.com", "facebook.com",
  "steampowered.com", "github.com", "alpha.gr", "eurobank.gr",
  "piraeusbank.gr", "nbg.gr"
];

const RISKY_TLDS = [".xyz", ".top", ".tk", ".ml", ".ga", ".cf", ".gq", ".buzz", ".click"];

function getLevenshteinDistance(a, b) {
  const matrix = Array.from({ length: a.length + 1 }, () =>
    Array(b.length + 1).fill(0)
  );

  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[a.length][b.length];
}

function getRootDomain(hostname) {
  const parts = hostname.split(".");
  if (parts.length <= 2) return hostname;
  return parts.slice(-2).join(".");
}

function analyzePage() {
  let riskScore = 0;
  const reasons = [];

  const fullUrl = window.location.href.toLowerCase();
  const hostname = window.location.hostname.toLowerCase();
  const rootDomain = getRootDomain(hostname);

  if (window.location.protocol !== "https:") {
    riskScore += 30;
    reasons.push("Η σύνδεση δεν είναι κρυπτογραφημένη (λείπει το HTTPS).");
  }

  const ipRegex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
  if (ipRegex.test(hostname)) {
    riskScore += 55;
    reasons.push("Η σελίδα χρησιμοποιεί απευθείας διεύθυνση IP αντί για όνομα domain.");
  }

  if (fullUrl.includes("@")) {
    riskScore += 50;
    reasons.push("Το URL περιέχει τον χαρακτήρα '@', τεχνική που κρύβει τον πραγματικό προορισμό.");
  }

  if (RISKY_TLDS.some((tld) => hostname.endsWith(tld))) {
    riskScore += 25;
    reasons.push("Το domain χρησιμοποιεί κατάληξη υψηλού ρίσκου (TLD).");
  }

  if (hostname && !ipRegex.test(hostname)) {
    for (const brand of PROTECTED_BRANDS) {
      const brandName = brand.split(".")[0];
      const currentName = rootDomain.split(".")[0];

      if (rootDomain === brand) break;

      if (hostname.includes(brandName) && rootDomain !== brand) {
        riskScore += 60;
        reasons.push(`Πιθανό Subdomain Spoofing: Το όνομα "${brandName}" εμφανίζεται σε ξένο domain (${rootDomain}).`);
        break;
      }

      const distance = getLevenshteinDistance(currentName, brandName);
      if (distance > 0 && distance <= 2 && brandName.length >= 5) {
        riskScore += 65;
        reasons.push(`Πιθανό Typosquatting: Το "${rootDomain}" μοιάζει ύποπτα με το επίσημο "${brand}".`);
        break;
      }
    }
  }

  const hasPasswordField = document.querySelector('input[type="password"]') !== null;
  if (hasPasswordField && riskScore > 0) {
    riskScore += 35;
    reasons.push("Η σελίδα ζητάει κωδικό πρόσβασης ενώ παρουσιάζει ύποπτα χαρακτηριστικά.");
  }

  if (riskScore >= 50) {
    showWarningBanner(riskScore, reasons);
  }

  chrome.runtime.sendMessage({
    type: "PHISHING_RESULT",
    score: Math.min(riskScore, 100),
    reasons: reasons,
    url: hostname || "Local File"
  });
}

function showWarningBanner(score, reasons) {
  if (document.getElementById("phishing-guard-banner")) return;

  const banner = document.createElement("div");
  banner.id = "phishing-guard-banner";
  banner.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    background-color: #b91c1c;
    color: #ffffff;
    z-index: 2147483647;
    padding: 16px 24px;
    font-family: system-ui, -apple-system, sans-serif;
    box-shadow: 0 4px 12px rgba(0,0,0,0.4);
    border-bottom: 3px solid #7f1d1d;
    box-sizing: border-box;
  `;

  const reasonsList = reasons.map((r) => `<li style="margin: 4px 0;">${r}</li>`).join("");

  banner.innerHTML = `
    <div style="max-width: 1100px; margin: 0 auto; display: flex; justify-content: space-between; align-items: flex-start; gap: 16px;">
      <div>
        <div style="font-size: 16px; font-weight: 700; margin-bottom: 6px;">
          ⚠️ REAL-TIME PHISHING GUARD — ΕΝΤΟΠΙΣΤΗΚΕ ΥΨΗΛΟΣ ΚΙΝΔΥΝΟΣ (Risk Score: ${Math.min(score, 100)}/100)
        </div>
        <ul style="margin: 0; padding-left: 20px; font-size: 13px; line-height: 1.4;">
          ${reasonsList}
        </ul>
      </div>
      <button id="close-phishing-banner" style="
        background: #ffffff;
        color: #b91c1c;
        border: none;
        padding: 6px 12px;
        border-radius: 4px;
        font-weight: 700;
        cursor: pointer;
        flex-shrink: 0;
      ">Αγνόηση (Κλείσιμο)</button>
    </div>
  `;

  document.body.prepend(banner);

  document.getElementById("close-phishing-banner").addEventListener("click", () => {
    banner.remove();
  });
}

analyzePage();