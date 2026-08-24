# वाहन चालक पंजी — Vehicle Log Book App

Compact web app jo vehicle trip entries leke seedha aapki Google Sheet me save karti hai.

## Files
- `index.html` — मुख्य ऐप (isi me Google Sheet URL पहले से डला हुआ है)
- `manifest.json`, `favicon.ico`, `icon-16.png`, `icon-32.png`, `icon-180.png`, `icon-192.png`, `icon-512.png` — ऐप आइकन (browser tab + "Add to Home Screen")
- `icon.svg` — आइकन का source file (चाहें तो रंग/डिज़ाइन बदल सकते हैं)
- `AppsScript_Code.gs` — Google Sheet से जोड़ने वाला backend code (पहले से Sheet में सेट कर चुके हैं)

## GitHub पर होस्ट करना (GitHub Pages)

1. **github.com** पर लॉगिन करें → ऊपर right में **+** → **New repository**
2. कोई भी नाम दें, जैसे `vehicle-log-book` → **Public** चुनें → **Create repository**
3. नई repo के पेज पर **"uploading an existing file"** लिंक पर क्लिक करें
4. इस folder की **सारी फ़ाइलें** (index.html, manifest.json, favicon.ico, icon-*.png, icon.svg) एक साथ खींचकर छोड़ दें (drag & drop)
5. नीचे **Commit changes** दबाएँ
6. Repo के ऊपर **Settings** टैब खोलें → left menu में **Pages** पर जाएँ
7. **Branch** के नीचे `main` चुनें, folder `/root` रहने दें → **Save**
8. 1-2 मिनट रुकें, पेज रीफ्रेश करें — ऊपर एक लिंक दिखेगा जैसे:
   `https://आपका-username.github.io/vehicle-log-book/`

बस — यही लिंक जिसे भी भेजेंगे, वो बिना किसी लॉगिन के फॉर्म भर सकेगा और डेटा सीधे आपकी Google Sheet में जाएगा। फ़ोन पर खोलकर "Add to Home Screen" करने पर यह आइकन के साथ ऐप जैसा दिखेगा।

## ध्यान रखें
- `index.html` का नाम बदलें नहीं (GitHub Pages इसे home page के तौर पर ढूंढता है)
- सारी फ़ाइलें एक ही folder (repo root) में रहनी चाहिए, subfolder में नहीं
- Google Sheet का tab नाम `LOG BOOK` ही रहना चाहिए, वरना entries save नहीं होंगी (`AppsScript_Code.gs` में `SHEET_NAME` बदलकर ठीक कर सकते हैं)
