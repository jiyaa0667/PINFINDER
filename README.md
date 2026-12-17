```
 ┌──────────────────────────────────────────┐
 │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │  ┌────────┐
 │                                          │  │ ✉ PIN  │
 │     To:  Anyone who delivers parcels     │  │ 421301 │
 │          and hates searching PIN codes   │  └────────┘
 │                                          │
 │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
 └──────────────────────────────────────────┘
```

# 📮 PinFinder

**A small postal PIN code directory for courier staff.**
Type an area, a district or a PIN code, and the matching rows show up instantly.

Made for the Web Fundamentals case study using only **HTML, CSS and JavaScript**. No frameworks, no libraries.

---

## Why I made this

Couriers look up PIN codes all day. Scrolling through a long list or searching Google every time is slow. PinFinder keeps the data in one place, so you can search, sort and copy a PIN in a couple of seconds.

---

## What it can do

- **Search as you type.** It matches the PIN, the area or the district. Try `421301`, `Kalyan` or `Pune`.
- **Sort the list.** Choose default order, by PIN code, or by area name (A to Z).
- **Show the full address.** Click any row and the address appears in the box below the table.
- **Copy a PIN.** Double-click a row to put its PIN in the copy box, then press **Copy PIN**.
- **Three pages, one file.** Home, PinFinder and How to use all live in `index.html`.
- **Works on phones.** The State column is hidden on small screens so the table fits.

---

## The three pages

| Page | What is on it |
|------|---------------|
| **Home** | A short intro and a button that opens the directory |
| **PinFinder** | The search box, sort menu, table and address box |
| **How to use** | Simple steps for using the app |

---

## Folder structure

```
pinfinder/
├── index.html          all three pages
├── style.css           colours, layout, mobile styles
├── script.js           loading data, search, sort, clicks
├── README.md           this file
└── data/
    └── pincodes.json   the PIN code records
```

---

## How to run it

1. Download or copy the whole `pinfinder` folder.
2. Open the folder in **VS Code**.
3. Install the **Live Server** extension if you don't have it.
4. Right-click `index.html` and choose **Open with Live Server**.

> ⚠️ **Don't just double-click `index.html`.**
> The page uses `fetch()` to read `pincodes.json`, and browsers block that on a plain `file://` address. You will see the message *"Could not load data"*. Live Server fixes this.

---

## How it works

**Switching pages.** Every nav link points to something like `#about`. When the link is clicked, the address bar hash changes and the `hashchange` event fires. A function called `showPage()` then hides every section except the one whose `id` matches the hash.

**Loading the data.** `fetch()` reads `data/pincodes.json` once when the page opens. The records are stored in an array called `data`.

**Search and sort.** `showRecords()` does the main work every time you type or change the sort menu:

1. Filter the array to rows that contain the text you typed.
2. Sort the result if a sort option is chosen.
3. Rebuild the table rows from what is left.

**Clicks.** Each row gets its own `onclick` (show the address) and `ondblclick` (put the PIN in the copy box). The copy button uses `navigator.clipboard.writeText()`.

---

## Sample data

The JSON file holds 15 records. Each one looks like this:

```json
{ "pin": "421301", "area": "Kalyan West", "district": "Thane", "state": "Maharashtra" }
```

It covers Thane, Mumbai, Pune and Nagpur, plus one location each in Delhi, Bengaluru, Chennai, Kolkata and Hyderabad.

To add more, copy a line, change the values and keep the comma between records.

---

## Built with

| Tech | Used for |
|------|----------|
| **HTML** | Page structure, table, input boxes |
| **CSS** | Colours, Flexbox layout, hover effects, media query for mobile |
| **JavaScript** | `fetch()`, search, sort, click events, page switching |

---

## Things I could add later

- Highlight the matching text inside the rows
- A bigger dataset with real PIN codes for the whole state
- Filter by state with a second dropdown
- A "recently copied" list
- Dark mode

---

## Author

--Jiya Maheshkumar Patel
--Web Fundamentals  Major project Case Study


---

*Happy delivering. 📦*
