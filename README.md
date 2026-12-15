\# 🛡️ Real-Time Phishing Guard



A lightweight \*\*Manifest V3\*\* browser extension that detects phishing attempts and suspicious websites in real time using multi-layered heuristic scoring, DOM inspection, and string-similarity algorithms.



\---



\## 🎯 Overview



Phishing attacks increasingly rely on visual deception, lookalike domains, and URL obfuscation to harvest user credentials. \*\*Real-Time Phishing Guard\*\* analyzes every webpage as it loads—evaluating URL structure, domain similarity against high-value targets, encryption status, and sensitive form inputs—to alert users before credentials are compromised.



\---



\## 🚀 Key Detection Features



\* \*\*Typosquatting Detection (Levenshtein Distance):\*\* Computes the edit distance between the active root domain and a curated list of protected brands (financial institutions, cloud/tech providers, e-commerce platforms) to catch deceptive lookalikes (e.g., `paypa1.com`, `g00gle.com`, `micros0ft.com`).

\* \*\*Subdomain Spoofing Detection:\*\* Flags deceptive URL hierarchies where a legitimate brand name is embedded as a subdomain of an untrusted root domain (e.g., `paypal.com.account-verify.xyz`).

\* \*\*URL Obfuscation \& Risky TLD Analysis:\*\* Detects `@` symbol redirection tricks, direct IP-based hosting instead of domain names, and high-risk Top-Level Domains commonly abused in phishing campaigns (`.xyz`, `.tk`, `.top`, `.ml`, `.ga`, `.cf`, `.gq`, `.buzz`, `.click`).

\* \*\*Credential Harvesting \& Protocol Inspection:\*\* Scans the DOM in real time for `<input type="password">` fields served over unencrypted HTTP connections or combined with other suspicious indicators.

\* \*\*Real-Time Risk Scoring \& Visual Alerts:\*\*

&#x20; \* \*\*On-Page Warning Banner:\*\* Injects a high-visibility red alert banner at the top of high-risk pages (`Risk Score >= 50`) detailing the exact triggers.

&#x20; \* \*\*Dynamic Toolbar Badge \& Popup:\*\* Updates the extension icon badge per tab (`OK`, warning score, or high-risk score) and provides a dark-mode breakdown dashboard inside the extension popup.



\---



\## 🧠 Architecture (Manifest V3)



```text

phishing-detector/

├── manifest.json      # Extension configuration, permissions, and service worker setup

├── content.js         # Lexical URL analysis, Levenshtein engine, DOM scan, and banner UI

├── background.js      # Background service worker managing per-tab storage and badge states

├── popup.html         # Extension dashboard UI

├── popup.js           # Fetches active tab scan results and renders risk metrics

└── screenshots/       # Demo screenshots for documentation

```



\### Risk Scoring Engine Breakdown



| Indicator | Weight | Description |

| :--- | :---: | :--- |

| \*\*Typosquatting Match\*\* | `+65` | Levenshtein distance of `1–2` characters from a protected brand |

| \*\*Subdomain Spoofing\*\* | `+60` | Protected brand keyword found inside a third-party domain |

| \*\*Raw IP Hostname\*\* | `+55` | Page served directly via an IPv4 address instead of a domain |

| \*\*URL `@` Obfuscation\*\* | `+50` | Presence of `@` character used to mask the true destination host |

| \*\*Unencrypted Credential Form\*\* | `+35` | `<input type="password">` detected alongside existing risk flags |

| \*\*Missing HTTPS\*\* | `+30` | Connection served over unencrypted `http://` or local protocol |

| \*\*High-Risk TLD\*\* | `+25` | Domain ends with a TLD frequently associated with disposable phishing sites |



\---



\## 🛠️ Installation (Developer Mode)



1\. \*\*Clone the repository:\*\*

&#x20;  ```bash

&#x20;  git clone \[https://github.com/chrysouly04/real-time-phishing-guard.git](https://github.com/chrysouly04/real-time-phishing-guard.git)

&#x20;  ```

2\. Open Google Chrome (or any Chromium-based browser) and navigate to `chrome://extensions/`.

3\. Enable \*\*Developer mode\*\* using the toggle in the top-right corner.

4\. Click \*\*Load unpacked\*\* and select the cloned project folder.

5\. \*(Optional)\* To test with local HTML mockups, click \*\*Details\*\* on the extension card and enable \*\*Allow access to file URLs\*\*.



\---



\## 📸 Screenshots



\### 1. Real-Time On-Page Warning Banner

!\[Warning Banner](screenshots/warning-banner.png)



\### 2. Extension Popup Risk Breakdown

!\[Extension Popup](screenshots/popup-dashboard.png)



\---



\## 🔮 Future Improvements



\* \*\*Threat Intelligence API Integration:\*\* Query Google Safe Browsing or PhishTank APIs for known malicious URLs.

\* \*\*Domain Age Lookup (WHOIS/RDAP):\*\* Flag newly registered domains (`< 30 days old`) requesting login credentials.

\* \*\*Lightweight ML Classifier:\*\* Integrate an ONNX/TensorFlow.js model trained on phishing URL lexical features for probabilistic scoring.



\---



\## 📄 License



This project is open-source and available under the \[MIT License](LICENSE).

