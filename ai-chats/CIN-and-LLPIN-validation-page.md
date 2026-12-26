# CIN and LLPIN validation page

Started: 2026-12-23T14:18:26.951848Z

## You

I'm building a web page that checks a pasted list of CINs and LLPINs, for a
hiring task. The attached guide is my starting notes and may have mistakes.
Ignore its code. Explain the two formats briefly, then check its state and
company-type codes against online sources and list what's wrong or missing. Users are CAs, lawyers and business owners. It will be hosted on GitHub Pages
in plain HTML, CSS and JS that I can explain. Suggest the page layout and the
validation rules. No code yet.

[uploaded file: CIN_and_LLPIN_Study_Guide.pdf]

## Claude

I'll check the guide's codes against online sources, then suggest the layout and rules.

**The two formats**

A **CIN** identifies a company. It has 21 characters, and `L17110MH1973PLC019786` splits like this:

`L` listing status · `17110` industry (NIC) code · `MH` state or Registrar (ROC) · `1973` incorporation year · `PLC` company type · `019786` registration number

An **LLPIN** identifies a limited liability partnership. It is three letters and four digits, such as `AAB-1234`, and tells you nothing about state, year or activity.

**State codes: problems in the guide**

I found no official MCA list, and at least one decoder site says MCA has not published a public specification of the CIN. So these rest on private sites and real filings.

- **Five new ROC codes are missing.** Since 16 February 2026, new CINs can carry DC, MR, ME, UW and WR (Delhi, Mumbai, Nagpur, Uttar Pradesh and Kolkata). This is the most serious gap, because new companies would be rejected.
- **Two older ROC codes are missing:** PN for Pune and TZ for Coimbatore.
- **UT is missing** for Uttarakhand. It appears in real CINs such as [U73100UT2024PTC017735](https://wisebooks.in/company/isuremedia-private-limited-u73100ut2024ptc017735), and older ones use UR, [as Polyplex does](https://nsearchives.nseindia.com/corporate/POLYPLEX_15092025192432_Proceedings_of_40th_AGM.pdf). The guide's UK looks wrong: it is the ISO code, and I saw no CIN using it.
- **Ladakh:** the guide says LA, but the one detailed list I opened gives LH, with some older companies showing JK.
- **Chhattisgarh:** that list shows only CT. I found no CIN evidence for CG.

**Company-type codes**

- **FLC is missing.** Sources disagree on its meaning: some say a public subsidiary of a foreign company, others a financial lease company. I'd label it "FLC (meaning varies by source)".
- **FTC is incomplete.** It is specifically a private subsidiary of a foreign company.
- **GAP and GAT** are better described as public and private companies limited by guarantee. I found nothing supporting the guide's "without share capital".

One other error: the guide's LLPIN message asks for "4 non-zero digits", which would wrongly suggest `AAB-1023` is invalid. Only `0000` should fail.

**Page layout**

1. Title, one line of instructions, and "Your list is checked in your browser and is not uploaded."
2. A large paste box with **Check**, **Try a sample** and **Clear**.
3. Counts for Valid, Needs review and Invalid, which also work as filters.
4. Results in the pasted order: line number, input, status, company or LLP, decoded details, and what to fix. On phones, show each as a card.
5. **Download CSV**, useful for CAs and lawyers working with client lists.
6. A footer saying "A valid format does not mean the company or LLP exists. Verify on the MCA portal", with the date you last checked the codes.

**Validation rules**

- Split on new lines, commas, semicolons and tabs. Then remove spaces inside each entry and uppercase it, since filings sometimes print `U67120DL1993 PTC 052486`.
- **LLPIN:** `AAA-1234`, hyphen optional, digits not `0000`.
- **Invalid CIN:** wrong length, first letter not L or U, non-digits in the NIC or serial positions, year before 1850 or in the future, or serial `000000`.
- **Needs review:** unknown state or type code, `L` combined with `PTC` or `OPC`, or a duplicate entry. With no official list, an unfamiliar code shouldn't be called invalid.
- Report **every** problem in an entry, with its character positions.
- Point out likely O/0 or I/1 mix-ups, but never silently correct them.
- Recognise foreign company numbers (FCRN, such as F01234) and say they aren't checked here.

For code you can explain, I'd keep three files: `index.html`, `style.css` and `script.js`, with the code lists as plain objects at the top of the script.

## You

I'm attaching screenshots of my Spline design. Now build the full page with the same colours and style. Use only HTML, CSS and JavaScript, in 3 files: index.html, style.css and script.js.
What it should do:
1) I paste a list of CINs and LLPINs, one per line.
2) For each one show if it's valid or not, and if not, what exactly is wrong.
3) Show company or LLP, listed or unlisted, state, year and company type.
4) Use the corrected codes we checked earlier, and don't make up details for LLPINs.
5) Don't use innerHTML for the pasted text.
6) It shouldn't break on empty input, messy input or a very long list.
7) It should look good on both phone and laptop.
8) Add an example button, total counts and CSV download.
Design matters as much as the code. It should look ready to go live on filesure.in, and CAs, lawyers and business owners should understand it the first time without instructions. Take care with layout, fonts, spacing and colours. Make proper screens for empty input, wrong input and very long lists. On phones, don't make me scroll sideways.
I want it to feel interactive too. Clicking on the counts should filter the results, each result can open to show more details, and copy should show "copied". Keep the animations light, and turn them down if the user has reduced motion on.
I also want the 3D orb from Spline. Put it near the heading and make it react to the mouse. It shouldn't cover the input or results, and the page should still work if it doesn't load. Make it small or hide it on phones if it slows the page, and don't load it if reduced motion is on. The viewer code is below.
Give me a zip of the files and tell me how to run it.

[uploaded file: Screenshot 2026-12-23 210124.png]

## Claude

I'll build your checker page in the screenshot's black and teal style and zip the three files.

## You

Continue

## Claude

Writing the three files now. Your message didn't include the Spline viewer code, so I'll leave a clearly marked slot for it, with a lightweight built-in orb until you paste it in.

I've packaged `index.html`, `style.css` and `script.js` into `cin-checker.zip`. The script passes a syntax check, but I haven't tried the page in a browser.

**Run it:** unzip, then double-click `index.html`. To open it on your phone too, run `python -m http.server 8000` in that folder and visit `http://<your-laptop-IP>:8000` on the same Wi-Fi.

**Publish it:** upload the three files to the root of a GitHub repository, then go to **Settings → Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.

**Add your Spline orb:** the viewer code didn't come through, so the page currently draws its own bubble orb. Paste your two addresses into `SPLINE_VIEWER` and `SPLINE_SCENE` at the top of `script.js`. The Spline version loads only on larger screens with reduced motion off. Check that it replaces the built-in orb cleanly once you've added it.

**Before you submit, try these:**
- Press **Try an example**, then click each count, open a result, copy a number and download the CSV.
- Try it at phone width, with an empty box, random text and a few thousand lines.
- Note that commas, semicolons and tabs also separate entries, so messy pastes still work.

For the interview, be ready to explain `check` and `checkCin` (the rules), `el` (why pasted text is safe: it only goes in through `textContent`) and `draw` (100 rows at a time for long lists). I can walk you through any of them.

## You

Add an option to upload or drag and drop a PDF, keeping paste as the main way. Read the PDF in the browser with pdf.js so the file is never uploaded anywhere, and say that on the page. Find the CINs and LLPINs in the text, including ones with small mistakes, put them in the input box so I can check them, and then validate. Handle these with clear messages: scanned PDF with no text, password protected, not a PDF, very large file, and nothing found. Don't pick up random words or numbers as LLPINs. Explain the new code simply

## Claude

I'll add PDF reading to the three files, then test the number-finding rules on some tricky text.

PDF upload and drag-and-drop are now in `cin-checker.zip`. I tested the number-finding rules on a short piece of tricky text, but haven't tried a real PDF or the page in a browser.

**How the new code works**

1. **Getting the file:** the button and the drop area both pass it to `readPdf`.
2. **Safety checks:** it rejects files over 20 MB, then looks for `%PDF-` near the start, so a renamed photo doesn't get through.
3. **Reading:** pdf.js loads only when someone picks a PDF. The library comes from a public server (cdnjs), but your file stays in the browser. It reads up to 200 pages, one at a time.
4. **Finding numbers:** `findNumbers` uses regular expressions (text patterns).
5. **Review:** the numbers are added below anything already in the box. You compare them and press **Check numbers**.

**What gets picked up**

- **CINs:** anything with the right overall shape, even with stray spaces, a wrong first letter, O typed for zero, or a digit too few. The checker then says what's wrong.
- **LLPINs after the word "LLPIN":** the hyphen is optional.
- **LLPINs on their own:** these need capitals, a hyphen and a first letter A. This skips things like `ISO-9001` and `NOV-2024`.

The catch with that last rule is that an unlabelled LLPIN starting with another letter, or with APR or AUG, will be missed. A code like `ABC-1234` that isn't an LLPIN could also slip through, which is why you review the box first. A badly broken number may not be found at all.

**Error messages:** a password error from pdf.js gets its own message, and a PDF where every page is blank is reported as a likely scan.

**Test before submitting:** try a normal PDF, a scanned one, a password-protected one, a renamed `.jpg`, a file over 20 MB and a PDF with no numbers. Do this on the published GitHub Pages link too, since browsers can behave differently when you open the file directly.

## You

Give a sample pdf to test

## Claude

I'll make a few small test PDFs, one for each case, and check the main one against your script.

`test-pdfs.zip` has five files covering the main cases. All the numbers in them are test data. Clear the box before each one.

| File | What you should see |
|---|---|
| `1-sample.pdf` | 10 numbers added to the box |
| `2-password.pdf` (password `test123`) | The password protected message. The page doesn't ask for the password. |
| `3-scanned.pdf` (a shape, no text) | The "probably a scan" message |
| `4-nothing-found.pdf` | "No CINs or LLPINs were found" |
| `5-not-a-pdf.pdf` | "This is not a PDF" |

After you press **Check numbers** on the sample, the counts should be **10 total: 5 valid, 2 needs review, 3 invalid**.

- **Needs review:** the listed private company (`L…PTC`) and the unknown state code `XX`.
- **Invalid:** the wrong first letter `X`, the letter O in the year, and the CIN with a digit missing.

The repeated CIN should appear only once, and the ISO code, date, phone number and PAN should be ignored. I checked that the number-finding rules pick up exactly those 10 from the sample's text, but the messages and counts still need your test in a browser.

For the large-file message, use any PDF over 20 MB.

## You

Remove "Needs review". Every ID should be either Valid or Invalid. U72200ZZ2020PTC123456 is invalid because ZZ is not a state code, and U72200KA2020XYZ123456 is invalid because XYZ is not a company type. Check that the code lists are complete first. After checking, every result should show: valid or invalid (with the exact reason), company or LLP, listed or unlisted, state full name, year of incorporation and company type. For LLPINs, write "Not part of LLPIN" for state and year, and show them as unlisted. Show these directly, not hidden inside details. Test with MH, KA, DL, TG and GJ and show me the results.

## Claude

I'll check both code lists against sources again first, because an unknown code will now mark an ID invalid.

The sources agree on the 12 company types, and one list adds `CG` for Chhattisgarh, which would otherwise be wrongly rejected. Now I'll make the changes and run your test IDs.

Every result is now **Valid** or **Invalid**, with all the details shown directly on the card. I ran these made-up IDs through the checking code (not in a browser):

| ID | Result | Kind | Listing | State | Year | Type |
|---|---|---|---|---|---|---|
| `U72200MH2020PTC123456` | Valid | Company | Unlisted | Maharashtra | 2020 | Private limited |
| `U72200KA2020PTC123456` | Valid | Company | Unlisted | Karnataka | 2020 | Private limited |
| `U72200DL2020PTC123456` | Valid | Company | Unlisted | Delhi | 2020 | Private limited |
| `U72200TG2020PTC123456` | Valid | Company | Unlisted | Telangana | 2020 | Private limited |
| `U72200GJ2020PTC123456` | Valid | Company | Unlisted | Gujarat | 2020 | Private limited |
| `U72200ZZ2020PTC123456` | Invalid | Company | Unlisted | Unknown | 2020 | Private limited |
| `U72200KA2020XYZ123456` | Invalid | Company | Unlisted | Karnataka | 2020 | Unknown |
| `AAB-1234` | Valid | LLP | Unlisted | Not part of LLPIN | Not part of LLPIN | Limited liability partnership |

- **ZZ reason:** Characters 7 and 8: "ZZ" is not a state code.
- **XYZ reason:** Characters 13 to 15: "XYZ" is not a company type.

**Are the code lists complete?** I can't guarantee it, because I found no official MCA list.

- **Company types:** the sources I checked agree on the same 12 codes, all included.
- **States:** I added `CG` for Chhattisgarh, which [this company secretary's list](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/) uses. `LA` and `UK` are still invalid, as I found them in no CIN list. Check any real rejected number on the MCA portal.

**Other changes**

- A listed private company (`L…PTC`) is now Valid, since its format is correct.
- A repeated number keeps its result and gets a note.
- Foreign company numbers (FCRN) are Invalid, with the reason given.
- In `1-sample.pdf`, you should now see **6 valid and 4 invalid**.

## You

For LLPINs, change "Not part of LLPIN" to "Not in the number" for state and year. Add one short note on the result: "An LLPIN is only a serial number. Check MCA records for state and incorporation date."

## Claude

I'll make both LLPIN text changes and update the zip.

I've updated `cin-checker.zip`. For LLPINs, state and year now read **Not in the number**, and each LLPIN result shows your note: "An LLPIN is only a serial number. Check MCA records for state and incorporation date."

The note also appears in the CSV, under "Reason or note". If you've already published the page, you only need to replace `script.js` on GitHub.

## You

Change the serial number error to: "Registration number (characters 16 to 21) is 000000. Registration numbers start from 000001." Also, for every CIN, show the 6 parts separately with labels in the details, and highlight the wrong part in red.

## Claude

I'll add the labelled six-part view and update the serial number message.

I've updated `cin-checker.zip`. The registration number error now uses your wording for `000000`. I checked the logic with a `000000` ID and a `ZZ` ID, and each marked the right part, but I haven't viewed the layout in a browser.

Each 21-character CIN now shows **Listing status, Industry code, State code, Year, Company type and Registration number** as separate boxes. A wrong part turns red and also says "(wrong)", so it doesn't rely on colour alone. If several parts are wrong, all are marked.

Two cases to know about:

- A CIN with the **wrong length** has no six-part view, because a missing or extra character shifts the positions. It still shows the length error.
- If the serial number contains letters or other non-digits, it says the registration number must be 6 digits.

Replace both `script.js` and `style.css` on GitHub.

## You

For wrong length IDs, say how many characters are missing or extra, like "20 characters, a CIN needs 21 (1 missing)". If the first parts look correct, say which part seems short, but don't guess the missing character. For invalid IDs, hide the "Unknown" rows and just show the reason and "Check the number against the original document".

## Claude

I'll add the length messages and tidy up how invalid results look.

I've updated `cin-checker.zip`. Wrong-length CINs now get messages like these, taken from my test run:

- **Missing digit at the end:** "20 characters, a CIN needs 21 (1 missing). Registration number seems short: it has 5 of 6 characters."
- **Missing digit in the industry code:** "Industry code seems short: it has 4 of 5 characters."
- **One digit too many:** "22 characters, a CIN needs 21 (1 extra). Registration number seems too long: it has 7 of 6 characters."

It never suggests what the missing character might be. If the mix of letters and digits is too broken to tell which part is wrong, it gives only the length.

Invalid results now show the reason and **"Check the number against the original document."** Rows that would say "Unknown" are hidden, while details that could be read, such as state or year, still show. The CSV is unchanged and keeps "Unknown" so its columns stay complete.

To hide all the detail rows for invalid IDs, not only the unknown ones, I can change that. Replace `script.js` on GitHub.

## You

Update the page to match the attached reference: all state, ROC and company type codes, and the CIN and LLPIN rules. Show only Valid or Invalid, with the exact reason. Don't break what already works. Then test it and tell me what failed

[uploaded file: CIN_LLPIN_Reference.pdf]

## Claude

I'll update the codes and rules to match your reference, then test the page in a headless browser.

The page now uses your reference's codes and rules, and shows only Valid or Invalid. All the browser checks passed in the final run.

**What failed along the way**

- The test browser didn't start on the first try, and the second run hung. Both were problems with my test setup.
- The test tool timed out typing 5,000 lines into the box. When I set the text directly instead, checking it took 64 ms. **Paste a very long list yourself** to make sure the box stays responsive.

**What passed:** every reference code, a set of bad IDs, empty input, the example button, the Invalid filter, the 5,000-line list, no sideways scrolling at 360px, CSV download and all five test PDFs.

**Not tested:** the Spline orb, drag and drop, copy buttons, reduced motion and a real phone. The PDF tests used a local copy of pdf.js, so try one upload on your published page.

**What changed in behaviour**

- `LA` and `UK` are now **Valid**. I had found no CIN using either, so ask where they come from if you're questioned.
- `LH` is now **Invalid** because it isn't in the reference, although one of its own listed sources (Falconebiz) gives LH for Ladakh. **I'd check this before submitting.**
- The 1850 minimum year is gone, as your rule only says 4 digits and not in the future. This means `0000` now passes.
- `PN`, `MR`, `ME` and the other ROC codes now show the state name.
- An LLPIN without its hyphen is still accepted and shown with one.

Replace `script.js` on GitHub with the one in `cin-checker.zip`.

## You

Give a sample pdf to check all possible cases

## Claude

I'll make one PDF covering every code and error type the upload can detect, and check its expected counts with your script.

Upload `all-cases.pdf` with the box empty, then press **Check numbers**. You should see **74 numbers: 63 Valid and 11 Invalid**. I checked these counts using your script on the PDF's text, not in a browser.

It covers every state, ROC and company type code, a listed company, two LLPINs and these mistakes:

- a wrong first letter
- unknown state codes (`ZZ` and `LH`)
- a future year, or a letter O in the year
- an unknown company type
- a `000000` registration number
- a digit missing or extra
- `AAB-0000`

The ISO code, date, phone number and PAN at the end should not be picked up.

Some cases can't be tested by upload, because the PDF reader only picks up text shaped like a CIN or LLPIN. Clear the box and paste these:

```
F01234
U72200KA202PTC123456
U722A0KA2020PTC123456
AB-1234
hello
  u72200 ka2020 ptc 123456
aab1234
AAB-1234
```

The first five should be **Invalid** and the last three **Valid**, with the final one noted as a repeat. To test the empty-input message, press **Check numbers** with nothing in the box.

## You

This is my CIN/LLPIN checker for FileSure's hiring task. I want an independent final review before submitting. The task: paste a list of CINs and LLPINs, one per line, and get for each: valid or not (with exactly what's wrong), company or LLP, listed or unlisted, state, year of incorporation and company type. It's judged on correctness with tricky input, design for first-time users (CAs, lawyers, business owners), phone and laptop use, and empty, wrong or very long input. Please don't just agree with me. Run your own tricky tests on the logic, review the code, README and design, and list real problems by priority. Say what you actually ran and what you couldn't. This version is slightly different and I enhanced it with some additional features and improved design. Don't change any code yet.

[uploaded file: cin-checker (2).zip]

## Claude

I'll unpack the zip, read everything, then attack it with my own test inputs on copies, leaving your files unchanged.

Reading the code turned up several suspects, so now I'll try to prove or disprove them with tricky input.

I wouldn't submit it yet: it can mark a broken CIN as valid, and uploads can silently drop bad numbers. I wrote much of the earlier version, so this isn't a fully independent review, and a second person should still try it.

**Priority 1: fix before submitting**

1. **False "Valid".** `U72200KA2020PTC12345 1` (a digit missing, then a stray column number) is joined into `U72200KA2020PTC123451` and passes. The page never says it joined anything.
2. **Uploads hide errors.** A test CSV with several bad entries returned only the one good CIN and said "Found 1". `AAB-12345`, `AB-1234`, a short CIN and a CIN missing its first letter vanished. PDF reading also skipped `AAB-12345` and a CIN with a three-digit year. Uploads remove duplicates too, though the README says they're kept.
3. **Ordinary pasting fails.** A trailing full stop, brackets or `CIN-` in front makes a good CIN Invalid. `CIN No. U72200…` adds a junk row. `Reliance Industries Limited U72200…` gives two junk rows, and serial numbers or a header row do the same, which inflates the counts.
4. **README is unfinished.** It still says "add your Vercel link here", and you told me you'd host on GitHub Pages.
5. **Ladakh.** `LA` passes and `LH` fails. One source in your own reference gives `LH`, and I had found no CIN using `LA`. I didn't research this again.

**Priority 2: design and clarity**

- Only the **first** error shows on a row. The other errors and the LLPIN note are hidden under "Details", but the task asks for exactly what's wrong.
- At 360px the orb sits **behind the headline** and lowers its contrast.
- The input box starts about 1,000px down on both phone and laptop, so a first-time user sees decoration before the tool.
- Each phone result is very tall, about two per screen, which is tiring for long lists.
- Your reference PDF's year rule has no 1850 minimum, but the code and README do. I'd keep 1850 and correct the reference.

**Priority 3: polish and code**

- Buttons are 36–38px high, a bit small for touch.
- Text scrolling under the header shows through it.
- The empty Spline settings and their loader are unused code. The star effect adds more you'd have to explain in an interview.
- "Entry" numbers are positions after splitting, so they may not match the user's line numbers.
- `tests/` holds only PDFs, with no repeatable logic tests.

**What I ran**

- About 30 awkward inputs through your checking, CSV and number-finding functions.
- Headless Chromium at 1366px and 360px, including reduced motion, with no script errors or sideways scrolling.
- Both test PDFs, which matched your README: 63/11 and 8/7.
- 50,000 lines, checked in about 0.65 s.

**What I couldn't test:** a real phone, Safari or Firefox, your live site, drag and drop, the clipboard buttons, the downloaded CSV's contents, screen readers or Spline. pdf.js came from a local copy and web fonts were blocked, so screenshots used fallback fonts.

I changed no code. I'd fix items 1–3 first, then show every error on the row.

[uploaded file: desk0.png]
[uploaded file: phone1.png]
[uploaded file: pair.png]

## You

Fix only these, then retest. Keep the design otherwise the same.
1. "U72200KA2020PTC12345 1" must not become valid. Join spaced pieces only when the space falls between CIN parts (or after the 3 letters of an LLPIN), and show a visible note that spaces were removed.
2. PDF and CSV upload must not silently drop broken numbers (short, long, missing a letter, wrong year). Bring them into the list so they show as Invalid. Keep duplicates.
3. Handle pasted text like a trailing full stop, brackets, "CIN-", "CIN No.", company names, serial numbers and header rows without adding junk rows. Don't hide anything that looks like a broken number.
4. Show every error on the result, not only the first.
5. Add LH as Ladakh and keep LA.
6. On phones, stop the orb sitting behind the headline and bring the input box higher.
7. Remove the unused Spline code.
8. Replace the reference PDF in docs with a short reference.md that includes LH and the 1850 rule. Update the README and test counts (all-cases is now 64 valid, 10 invalid).
Show me what you ran for each.

## Claude

I'll work on a copy, starting with the phone layout and Spline rules in the stylesheet.

Now the patch. Paste, CSV and PDF will all go through one splitter, so they can't behave differently.

The patch applied and passes the syntax check. Now the retest, item by item, starting with the logic.

Two things need another pass: a company name plus year (`SBI 2020`) comes out as a valid LLPIN, and the phone input box, though higher, is still just below the first screen.

All eight fixes are in `cin-checker-fixed.zip`. I ran your input cases through the page's functions in Node, then checked layout and uploads in headless Chromium at 360px and 1366px, with no script errors or sideways scrolling.

| # | What I ran | Result |
|---|---|---|
| 1 | `…PTC12345 1`, `U72200 KA 2020 PTC 123456`, `AAB 1234` | The first is Invalid. The others are Valid, with the spaces note. |
| 2 | CSV and PDF-style text with seven broken numbers and a repeat | All seven show as Invalid, and repeats are kept. |
| 3 | Full stop, brackets, `CIN-`, `CIN No.`, company names, serials, headers | Good numbers come through with no junk rows. `72200KA…` and `AB-1234` still show as Invalid. |
| 4 | A CIN with several mistakes | All reasons are visible without opening Details. |
| 5 | `LH` and `LA` CINs | Both Valid. |
| 6 | Phone screenshot and positions | The orb is above the headline, and the input moved from 983px to 571px. |
| 7 | Searched the code, styles, page and README for "spline" | No matches. |
| 8 | Both test PDFs | `all-cases`: 64 valid, 10 invalid. `cin_test_sample`: 10 valid, 7 invalid. |

`cin_test_sample` changed from 8/7 because repeats are now kept, and I updated the README to match. The old reference PDF is replaced by `docs/reference.md`.

**Small changes beyond your list**

- To raise the input on phones, I hid the "Step 1" label, its subtitle and the two tick points under "Check now".
- Valid LLPINs no longer have a Details button, since it would open nothing.

**Limits to know**

- A company name followed by a number can still look like an LLPIN, for example `ABB 2020`. The spaces note is the only warning.
- Uploads skip PAN and GSTIN. They can also miss an LLPIN with no hyphen that doesn't start with A, unless it's labelled "LLPIN".
- A PAN pasted into the box shows as Invalid.

**Still not tested:** a real phone, Safari, your live site, drag and drop, and the clipboard buttons. pdf.js came from a local copy.

Before you submit, **the README still says "add your Vercel link here"**. Put your live link there.

[uploaded file: phone2.png]

## You

Final check

[uploaded file: cin-checker.zip]

## Claude

I'll unpack this version, compare it with my last one and rerun the tests without changing anything.

The code has changed, and the zip holds some extra folders. I'll check those, then run the behaviour tests.

This version has a different splitter from mine, so I'm testing it directly, then running it in the browser.

**Nearly ready, but not quite.** It's due today, so here's only what matters.

**Fix before submitting**

1. **Dates and standards pass as LLPINs.** `ISO-9001` and `NOV-2024`, pasted or in a CSV date column, show as **Valid**.
2. **Long wrong input is cut off on phones.** A 51-character entry runs off the screen at 360px, and error text in that list gets clipped. In `style.css`, `.code` has `white-space: nowrap`; replace it with `overflow-wrap: anywhere`.
3. **PDFs can merge two bad lines.** `U72200KA20` followed by `AAB-12345` on the next line became one entry, `U72200KA20AAB12345`.
4. **Don't send this zip as it is.** `.cloud-attachments/` holds screenshots of your Vercel setup and chat-sharing settings. Send the GitHub link, or remove that folder and `.vercel/`.
5. **Check the chat export.** It has only your 13 messages, no replies, and stops before this one. If FileSure wants full chats, it isn't enough.

**Smaller issues**

- `AB 1234` with a space disappears, so the README's "never hidden" claim isn't true.
- A PAN or GSTIN column in a CSV shows up as Invalid rows.

**What passed**

| Test | Result |
|---|---|
| Your earlier cases (`…PTC12345 1`, `CIN No.`, company names, brackets, spaced CINs) | Behaved as intended |
| Nine-entry CSV with broken numbers and a repeat | All nine kept |
| `all-cases.pdf` | 64 valid, 10 invalid, matches README |
| `cin_test_sample.pdf` | 9 valid, 7 invalid, matches README |
| `cin_test_cases.csv` | 75 valid, 17 invalid |
| 50,000 lines | Under 1 s in headless Chromium |
| Script errors | None |

**Not tested:** your live Vercel link (I couldn't open it), a real phone, Safari, drag and drop, and the clipboard buttons. pdf.js came from a local copy.

I changed nothing. Git shows two uncommitted files, `.gitignore` and the test CSV, but only their line endings differ. After fixing items 1–3, push, then open the live link on your phone and upload one PDF before you submit.

[uploaded file: att.png]
[uploaded file: phone4.png]
