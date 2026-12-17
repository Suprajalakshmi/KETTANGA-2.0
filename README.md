# KETTANGA

**A multilingual, voice-first missed-demand recording tool for Indian kirana stores.**

When a customer asks for something the shop doesn't stock, the shopkeeper says, "Nahi hai," and that demand disappears.

Sales apps record what sold. Nothing records what customers *wanted but couldn't get*.

Kettanga captures those missed requests through voice, in the shopkeeper's own language, and organises them into useful information for future stocking decisions.


## Demo

**Demo video:** [Watch the demo](PASTE-YOUR-EXISTING-VIDEO-LINK-HERE)

**Live app:** https://visionary-cocada-a94547.netlify.app/

---

## 1. The Problem

- A kirana owner hears many requests for products that are out of stock.
- Today, those requests live only in memory or in a paper notebook, if they are recorded at all.
- Stocking decisions are often made without a clear record of what customers actually requested.
- Typing product names in English can be a barrier for many shopkeepers, making digital tools less accessible.

## 2. What Kettanga Does Today

Kettanga is a working **client-side prototype** that allows a shopkeeper to:

1. **Speak or type** a missed request. For example: "Two packets Sunfeast Mom's Magic."
2. **Identify the product and quantity** using rule-based matching.
3. **Confirm the result** with a yes-or-no prompt before anything is saved.
4. **Save the entry** on the device.
5. **Review the information** through a Today summary, Missed list, Supplier Order list and spoken read-summary.

### The workflow

```text
Customer asks for an unavailable item
                 |
                 v
Shopkeeper speaks or types the request
                 |
                 v
Browser speech recognition -> Text
                 |
                 v
          Matching engine
     - Product list
     - Spelling-distance matching
     - Sound matching across scripts
     - Number-word recognition
                 |
                 v
       App displays its understanding
          "Product, quantity. Correct?"
                 |
           Yes   |   No
                 |    \
                 v     -> Discard / try again
        Saved on the device
                 |
                 v
 Today totals | Missed list | Supplier Order list
                 |
                 v
          Voice read-summary
```

## 3. Features and Development Status

| Feature | Status |
|---|---|
| Voice input | Built |
| Text input (fallback) | Built |
| Eight languages: Tamil, English, Hindi, Telugu, Kannada, Malayalam, Marathi and Bengali| Implemented |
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
| Send supplier list now or later | Built |
| Backup and restore | Built |
| Language switch after a failed recognition attempt | Built |
| Online brand check (external call) | Built |
| Editing existing records | Not built |
| Backend server and shared database | Not built |
| AI/LLM model integration | Not built |
| Sales tracking | Roadmap |
| Neighbourhood analytics | Roadmap |

## 4. How It Works

### What We Built Ourselves

There is **no AI model and no backend**. Everything between the speech engine's output and the saved record is handled by our own logic.

| Layer | Implementation |
|---|---|
| Application | A single web page (`index.html`) |
| Speech-to-text | Browser's built-in speech recognition |
| Language understanding | Rule-based matching engine |
| Product matching | Product list, spelling distance (edit distance) and phonetic matching across scripts |
| Quantity recognition | Number-word recognition from natural speech |
| Error control | Human confirmation (yes/no) before saving |
| Storage | Browser local storage on the device |
| External call | Online brand check |
| Backend / server database / AI API | None |

### Why Rule-Based Matching?

- A kirana store's product vocabulary is relatively small and closed, making rule-based matching a practical starting point.
- It is fast, predictable and explainable.
- It does not introduce a per-entry AI API cost.
- The confirmation step helps catch mistakes before records are saved.

### Matching Process

1. **Normalisation:** The recognised text is normalised.
2. **Number recognition:** Number words are converted into quantities.
3. **Spelling-distance matching:** The text is compared against the product list to identify near-matches and possible recognition errors.
4. **Sound matching:** Words are compared by pronunciation across scripts, allowing native-script and English product names to map to the same product.
5. **Confirmation:** The best match is displayed to the shopkeeper for confirmation.
6. **Retry and fallback:** If recognition fails, the app can switch the recogniser language and retry. The shopkeeper can also use text input.

## 5. Language Support

Kettanga currently supports:

- Tamil
- English
- Hindi
- Telugu
- Kannada
- Malayalam

Additional details:

- Product names are matched in English and native scripts.
- Mixed-language input, such as Hinglish and Tanglish, is partially handled.
- Spoken accuracy depends on the browser's speech recognition engine and has not yet been measured at scale.

See [Testing and Accuracy](#7-testing-and-accuracy).

## 6. How to Run the Application

### Requirements

- **Google Chrome or Microsoft Edge:** Speech recognition support varies across browsers.
- **A working microphone.**
- **An internet connection:** Required for browser speech recognition and the online brand check.

### Option A: Windows (Easiest)

1. Download or clone this repository and unzip it.
2. Double-click **`START-KETTANGA.bat`**. It starts a small local server and opens `http://localhost:8080`.
3. When the browser requests microphone access, click **Allow**.
4. Keep the black server window open while using the application. Close it to stop the server.

### Option B: Python (Any OS)

Open a terminal in the project directory and run:

```bash
cd KETTANGA-2.0
python -m http.server 8080
```

Then open the following address in Chrome or Edge:

```text
http://localhost:8080
```

### Why Use a Local Server?

Browsers generally allow microphone access only on secure contexts, such as `localhost` or HTTPS pages. Opening `index.html` directly from the file system may prevent microphone access.

### Troubleshooting

| Problem | Possible solution |
|---|---|
| Microphone button does nothing | Allow microphone access in browser site settings and use Chrome or Edge. |
| Nothing is recognised | Check your internet connection and selected language. |
| Wrong language is recognised | Switch the selected language and try again, or use text input. |
| Page won't load | Ensure the local server is running and port `8080` is available. |
| Entries disappeared | Entries are stored in browser local storage. Clearing browser data can erase them. |

## 7. Testing and Accuracy

We tested the matching engine with spoken and typed phrases.

The following table is intended to record the results of our informal tests:

| Language | Phrases tested | Correct on first attempt | Correct after confirmation/retry |
|---|---:|---:|---:|
| English | To be filled | To be filled | To be filled |
| Hindi | To be filled | To be filled | To be filled |
| Tamil | To be filled | To be filled | To be filled |
| Telugu | To be filled | To be filled | To be filled |
| Kannada | To be filled | To be filled | To be filled |
| Malayalam | To be filled | To be filled | To be filled |

*These are small, informal tests using the developers' own voices, not a formal accuracy study. Testing in noisy, real-shop conditions and with real shopkeepers is still required.*

## 8. Known Limitations

1. **No AI model:** Understanding is rule-based, so unusual phrasing may not be recognised correctly.
2. **No backend or server database:** Data is stored on one device and may be lost if browser data is cleared.
3. **Unmeasured spoken accuracy:** Recognition depends on the browser's speech engine and has not been measured at scale.
4. **Partial mixed-language handling:** Mixed-language input is not fully supported.
5. **No record editing:** Records can be deleted, but existing entries cannot currently be edited.
6. **Noisy environments:** Background noise can reduce speech recognition quality. Text input is available as a fallback.
7. **No sales tracking or neighbourhood analytics:** These are future development possibilities, not current capabilities.
8. **No real-shop validation yet:** The product still needs structured testing with shopkeepers in actual store environments.

## 9. Risks and Fallbacks

| Risk | Fallback or mitigation |
|---|---|
| Speech recognition fails or is inaccurate | Text input, language switching, retry and yes/no confirmation before saving. |
| No internet connection | Text entry and local matching can still be used; speech recognition and the online brand check require connectivity. |
| Product is not in the product list | Behaviour depends on the current matching and saving implementation; this should be verified during testing. |
| Data loss from clearing browser data | Planned improvement: cloud synchronisation and export. |
| Shopkeeper does not continue using the application | To be tested with real shops. The Supplier Order list is designed to make recorded demand easier to review. |
| Privacy and consent | Only the shopkeeper's own entries are stored on their device; customer identities are not recorded. |
| Operating cost | No cost per entry today. Any paid speech API introduced later would add a new cost to manage. |

## 10. About Wispr

Kettanga currently uses the **browser's built-in speech recognition**.

It is not natively integrated with Wispr Flow.

A workflow in which Wispr Flow dictates text into Kettanga's text input is a possible future direction, but this has not yet been tested.

## 11. Roadmap

Our development roadmap focuses on improving reliability, usability and the value of recorded demand.

1. Validate the application with real shopkeepers.
2. Measure accuracy properly across all six languages, including noisy environments.
3. Add the ability to edit existing records.
4. Explore optional cloud synchronisation and backup.
5. Develop sales tracking to compare missed demand against products subsequently sold.
6. Explore aggregated demand insights for distributors and neighbourhood retail.

### Long-Term Vision

Our vision is to evolve Kettanga from a missed-demand recording tool into a **demand intelligence platform** that connects customer requests, stocking decisions and actual sales.

We believe technology should adapt to people, not the other way around.

Our ambition is to make modern business technology more accessible to small retailers through natural conversation.

## 12. Repository Structure

```text
KETTANGA-2.0/
├── index.html          # The whole application
├── START-KETTANGA.bat  # One-click start for Windows
├── serve.ps1           # Local server script used by the .bat file
└── README.md           # Project documentation
```
