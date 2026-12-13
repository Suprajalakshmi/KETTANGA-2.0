KETTANGA 

**A multilingual, voice-first missed-demand recording tool for Indian kirana stores.**

When a customer asks for something the shop doesn't stock, the shopkeeper says "nahi hai" and that demand disappears. Sales apps record what sold. Nothing records what customers *wanted and couldn't get*. Kettanga captures it, by voice, in the shopkeeper's own language.

> Built for the Scaler x Wispr "India Runs on Voice" hackathon.

## Demo

[Watch the demo video](PASTE-YOUR-EXISTING-VIDEO-LINK-HERE)

Live app : https://astonishing-starship-a1854c.netlify.app/

---

## 1. The problem

- A kirana owner hears many requests a day for products that are out of stock.
- Today those requests live only in memory, or in a paper notebook, if at all.
- Stocking decisions are made without knowing what customers actually asked for.
- Typing product names in English is a barrier for many shopkeepers, so most digital tools don't get used for this.

## 2. What Kettanga does today

Kettanga is a working **client-side prototype** that lets a shopkeeper:

1. **Say or type** a missed request, for example "two packets Sunfeast Mom's Magic".
2. Have the app **identify the product and quantity** using rule-based matching.
3. **Confirm** with a yes or no before anything is saved.
4. **Save** the entry on the device.
5. **Review** it later through a Today summary, a Missed list, a supplier Order list, and a spoken read-summary.

### The flow

```
Customer asks for an unavailable item
        |
        v
Shopkeeper speaks (or types) the request
        |
        v
Browser speech recognition -> text
        |
        v
Our matching engine:
  product list + spelling-distance matching
  + sound matching across scripts + number words
        |
        v
App shows its understanding: "Product, quantity. Correct?"
        |
   yes  |  no
        v     \-> discard / try again
Saved on the device
        |
        v
Today totals | Missed list | Supplier Order list | Voice read-summary
```

## 3. Features

| Feature | Status |
|---|---|
| Voice input | Built |
| Text input (fallback) | Built |
| Six languages: Tamil, English, Hindi, Telugu, Kannada, Malayalam | Implemented |
| Product identification (rule-based) | Built |
| Spelling-distance matching | Built |
| Sound matching across scripts | Built |
| Number-word recognition | Built |
| Yes/no confirmation before saving | Built |
| Delete last entry / delete a row | Built |
| Today totals | Built |
| Missed list | Built |
| Supplier Order list | Built |
| Voice read-summary command | Built |
| Language switch after a failed recognition attempt | Built |
| Online brand check (external call) | Built |
| Editing existing records | Not built |
| Backend server and shared database | Not built |
| AI/LLM model integration | Not built |
| Sales tracking | Roadmap |
| Neighbourhood analytics | Roadmap |

## 4. How it works (what we built ourselves)

There is **no AI model and no backend**. Everything between the speech engine's output and the saved record is our own logic.

| Layer | What exists |
|---|---|
| Application | A single web page (`index.html`) |
| Speech to text | The browser's built-in speech recognition |
| Language understanding | Our rule-based matching engine |
| Product matching | Product list, spelling distance (edit distance) and phonetic matching across scripts |
| Quantity | Number-word recognition from natural speech |
| Error control | Human confirmation (yes/no) before saving |
| Storage | Browser local storage, on the device |
| External call | An online brand check |
| Backend / server DB / AI API | None |

### Why rule-based

- A kirana's product vocabulary is small and closed, which suits matching well.
- It is fast, predictable, explainable and has no cost per entry.
- The confirmation step catches mistakes before they are saved.

### Matching, step by step

1. **Normalise** the recognised text.
2. **Number words** are converted into a quantity.
3. **Spelling distance** compares the text against the product list to catch near-misses and recognition errors.
4. **Sound matching** compares words by pronunciation across scripts, so a native-script word and its English spelling can map to the same product.
5. The best match is **shown to the shopkeeper for confirmation**.
6. If recognition fails, the app can **switch the recogniser language** and retry, or the shopkeeper can **type instead**.

## 5. Languages

Tamil, English, Hindi, Telugu, Kannada, Malayalam.

- Product names are matched in English and native scripts.
- Mixed-language input (for example Hinglish or Tanglish) is **partially** handled.
- Spoken accuracy depends on the browser's speech engine. See [Testing](#7-testing-and-accuracy).

## 6. Run it

### Requirements

- **Google Chrome or Microsoft Edge** (speech recognition support varies in other browsers)
- A working **microphone**
- An **internet connection** (browser speech recognition and the brand check use it)

### Option A: Windows (easiest)

1. Download or clone this repository and unzip it.
2. Double-click **`START-KETTANGA.bat`**. It starts a small local server and opens `http://localhost:8080`.
3. When the browser asks for microphone access, click **Allow**.
4. Keep the black server window open while using the app. Close it to stop.

### Option B: Python (any OS)

```bash
cd KETTANGA-2.0
python -m http.server 8080
```

Then open `http://localhost:8080` in Chrome or Edge.

### Why a local server?

Browsers only allow microphone access on `localhost` or `https` pages, so opening `index.html` directly from the file system may not allow the mic.

### Troubleshooting

| Problem | Fix |
|---|---|
| Mic button does nothing | Allow the microphone in the browser's site settings, and use Chrome or Edge |
| Nothing is recognised | Check your internet connection and that the right language is selected |
| Wrong language heard | Switch the language in the app and try again, or use text input |
| Page won't load | Make sure the server window is still open and the port is `8080` |
| Entries disappeared | Entries live in browser local storage. Clearing browser data erases them |

## 7. Testing and accuracy

We tested the matching engine with spoken and typed phrases.

| Language | Phrases tested | Correct on first attempt | Correct after confirm/retry |
|---|---|---|---|
| English | FILL | FILL | FILL |
| Hindi | FILL | FILL | FILL |
| Tamil | FILL | FILL | FILL |
| Telugu | FILL | FILL | FILL |
| Kannada | FILL | FILL | FILL |
| Malayalam | FILL | FILL | FILL |

*These are small, informal tests on the developers' own voices, not a formal accuracy study. Tests in noisy, real-shop conditions and with real shopkeepers are still to be done.*

## 8. Known limitations

1. No AI model. Understanding is rule-based, so unusual phrasing can be missed.
2. No backend or server database. Data lives on one device and is lost if browser data is cleared.
3. Spoken accuracy depends on the browser's speech engine and has not been measured at scale.
4. Mixed-language handling is partial.
5. Records can be deleted but not edited.
6. Noisy environments reduce speech recognition quality. Text input is the fallback.
7. No sales tracking and no neighbourhood analytics yet.
8. Not yet validated with shopkeepers in real stores.

## 9. Risks and fallbacks

| Risk | Fallback |
|---|---|
| Speech recognition fails or is inaccurate | Text input, language switch and retry, yes/no confirmation before saving |
| No internet | Text entry works for matching; speech and the brand check need a connection |
| Product not in our list | Saved as entered and flagged for review (see `index.html` behaviour; update if different) |
| Data loss from clearing the browser | Planned: cloud sync and export |
| Shopkeeper doesn't keep the habit | To be tested with real shops; the Order list is designed to show the value quickly |
| Privacy and consent | Only the shopkeeper's own entries are stored, on their own device; no customer identity is recorded |
| Cost | No cost per entry today. Any paid speech API added later would be a new cost to manage |

## 10. About Wispr

Kettanga currently uses the **browser's own speech recognition**. It is not integrated with Wispr. A workflow where Wispr Flow dictates text into Kettanga's text box is a possible future direction.

## 11. Roadmap

1. Validate with real shopkeepers.
2. Measure accuracy properly across the six languages, including noisy conditions.
3. Add record editing.
4. Optional cloud sync and backup.
5. Sales tracking, to compare missed demand against what actually sold.
6. Aggregated demand insights for distributors and neighbourhood retail.

**Vision:** evolve from a demand-recording tool into a demand-intelligence platform that connects customer requests, stocking decisions and actual sales.

## 12. Repository structure

```
KETTANGA-2.0/
├── index.html          # The whole application
├── START-KETTANGA.bat  # One-click start for Windows
├── serve.ps1           # Local server script used by the .bat file
└── README.md           # This file
```

## 13. Team

- NAME: ROLE
- NAME: ROLE

Chennai Institute of Technology
Contact: EMAIL
0
