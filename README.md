# CIN and LLPIN Checker

Paste or upload a list of Indian company numbers (CIN) and LLP numbers (LLPIN), and see what each one means.

**Live demo:** https://cin-checker-three.vercel.app

## What you get

For every number:

- Valid or invalid, with every reason shown on the row
- Company or LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type

You can also filter results, open a part-by-part breakdown, copy numbers and download a CSV.

**Private by design:** your list and files stay in your browser. There is no login and no backend.

> A valid result means the **format** is correct, not that the company or LLP exists. Confirm on the MCA portal.

## Run it locally

Open `index.html` in a browser, or start a small server:

```bash
python -m http.server 8765
```

Then visit `http://localhost:8765`.

PDF upload needs an internet connection, because it loads pdf.js from cdnjs. Copy also needs a secure page: `localhost` or a live HTTPS site.

## How a CIN is built

`L` `17110` `MH` `1973` `PLC` `019786`

| Characters | Meaning | Rule |
|---|---|---|
| 1 | Listing status | `L` listed, `U` unlisted |
| 2–6 | Industry code | 5 digits |
| 7–8 | State or ROC code | For example `MH`, `KA`, `DL`, `LA` or `LH` |
| 9–12 | Year of incorporation | 1850 to the current year |
| 13–15 | Company type | For example `PTC`, `PLC`, `OPC` |
| 16–21 | Registration number | 6 digits, not `000000` |

## What about an LLPIN?

It is only a serial number: 3 letters and 4 digits, such as `AAB-1234`. It does not contain a state, year or type. An LLP is always unlisted.

Foreign company numbers (`F` followed by 5 digits) are identified as FCRN, not CIN or LLPIN.

## Input and limits

- Put one number per line. Commas, semicolons, tabs and spaces between numbers also work.
- Labels like `CIN:`, `CIN-`, `CIN No.` and `LLPIN:` are ignored. So are brackets, a trailing full stop, company names, header rows and serial numbers.
- Spaces inside a number are joined only between CIN parts, or after the 3 letters of an LLPIN (for example `L17110 MH1973 PLC019786` or `AAB - 1234`). The row shows a note when spaces are removed. `U72200KA2020PTC12345 1` stays one short, invalid number.
- A 4-digit year is not a serial number, so `SBI 2020` and `Infosys Ltd SBI 2020` are not read as LLPINs. `AAB 1234` on its own line is still read as `AAB-1234`, and a bare `AAB 2020` line is read as `AAB-2020` (with the spaces note).
- PDF and CSV uploads keep broken numbers (short, long, missing a letter, wrong year) so they show as Invalid. Names, headers and serial numbers are skipped.
- A number that looks broken is never hidden, in typed text, CSV or PDF.
- Duplicates are kept and marked.
- Upload a PDF or CSV of up to 20 MB.
- Only the first 200 pages of a PDF are read.
- Scanned and password-protected PDFs are not supported.
- Results appear 100 at a time.

## Project structure

```
index.html    page layout
style.css     design
script.js     checking, file reading and interface
docs/         format reference (reference.md)
tests/        sample PDFs and a CSV for testing
```

| Test file | Valid results | Invalid results |
|---|---|---|
| `tests/all-cases.pdf` | 64 | 10 |
| `tests/cin_test_sample.pdf` | 9 | 7 |
| `tests/cin_test_cases.csv` | covers every state and type code |

The CSV also holds broken and unsafe rows (script tags, a formula, an empty row) to test the input guards.

The counts include repeated numbers: `cin_test_sample.pdf` has one valid CIN twice (the second row is marked "Same as entry 1"), and a CIN split over two lines is joined.

## Sources

The codes and rules are listed in [`docs/reference.md`](docs/reference.md). They come from unofficial sources, last checked on 24 December 2026. The year rule starts at 1850, and `LH` is treated as Ladakh (as is `LA`).

## Built with AI

Built with help from Claude and Freebuff.
