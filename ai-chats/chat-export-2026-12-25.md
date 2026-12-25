### User

I'm building a web page that checks a pasted list of CINs and LLPINs, for ahiring task. The attached guide is my starting notes and may have mistakes.Ignore its code. Explain the two formats briefly, then check its state andcompany-type codes against online sources and list what's wrong or missing. Users are CAs, lawyers and business owners. It will be hosted on GitHub Pagesin plain HTML, CSS and JS that I can explain. Suggest the page layout and thevalidation rules. No code yet.

### User

I'm attaching screenshots of my Spline design. Now build the full page with the same colours and style. Use only HTML, CSS and JavaScript, in 3 files: index.html, style.css and script.js.What it should do:1) I paste a list of CINs and LLPINs, one per line.2) For each one show if it's valid or not, and if not, what exactly is wrong.3) Show company or LLP, listed or unlisted, state, year and company type.4) Use the corrected codes we checked earlier, and don't make up details for LLPINs.5) Don't use innerHTML for the pasted text.6) It shouldn't break on empty input, messy input or a very long list.7) It should look good on both phone and laptop.8) Add an example button, total counts and CSV download.Design matters as much as the code. It should look ready to go live on filesure.in, and CAs, lawyers and business owners should understand it the first time without instructions. Take care with layout, fonts, spacing and colours. Make proper screens for empty input, wrong input and very long lists. On phones, don't make me scroll sideways.I want it to feel interactive too. Clicking on the counts should filter the results, each result can open to show more details, and copy should show "copied". Keep the animations light, and turn them down if the user has reduced motion on.I also want the 3D orb from Spline. Put it near the heading and make it react to the mouse. It shouldn't cover the input or results, and the page should still work if it doesn't load. Make it small or hide it on phones if it slows the page, and don't load it if reduced motion is on. The viewer code is below.Give me a zip of the files and tell me how to run it.

### User

Continue

### User

Add an option to upload or drag and drop a PDF, keeping paste as the main way. Read the PDF in the browser with pdf.js so the file is never uploaded anywhere, and say that on the page. Find the CINs and LLPINs in the text, including ones with small mistakes, put them in the input box so I can check them, and then validate. Handle these with clear messages: scanned PDF with no text, password protected, not a PDF, very large file, and nothing found. Don't pick up random words or numbers as LLPINs. Explain the new code simply

### User

Give a sample pdf to test

### User

Remove "Needs review". Every ID should be either Valid or Invalid. U72200ZZ2020PTC123456 is invalid because ZZ is not a state code, and U72200KA2020XYZ123456 is invalid because XYZ is not a company type. Check that the code lists are complete first. After checking, every result should show: valid or invalid (with the exact reason), company or LLP, listed or unlisted, state full name, year of incorporation and company type. For LLPINs, write "Not part of LLPIN" for state and year, and show them as unlisted. Show these directly, not hidden inside details. Test with MH, KA, DL, TG and GJ and show me the results.

### User

For LLPINs, change "Not part of LLPIN" to "Not in the number" for state and year. Add one short note on the result: "An LLPIN is only a serial number. Check MCA records for state and incorporation date."

### User

Change the serial number error to: "Registration number (characters 16 to 21) is 000000. Registration numbers start from 000001." Also, for every CIN, show the 6 parts separately with labels in the details, and highlight the wrong part in red.

### User

For wrong length IDs, say how many characters are missing or extra, like "20 characters, a CIN needs 21 (1 missing)". If the first parts look correct, say which part seems short, but don't guess the missing character. For invalid IDs, hide the "Unknown" rows and just show the reason and "Check the number against the original document".

### User

Update the page to match the attached reference: all state, ROC and company type codes, and the CIN and LLPIN rules. Show only Valid or Invalid, with the exact reason. Don't break what already works. Then test it and tell me what failed

### User

Give a sample pdf to check all possible cases

### User

This is my CIN/LLPIN checker for FileSure's hiring task. I want an independent final review before submitting. The task: paste a list of CINs and LLPINs, one per line, and get for each: valid or not (with exactly what's wrong), company or LLP, listed or unlisted, state, year of incorporation and company type. It's judged on correctness with tricky input, design for first-time users (CAs, lawyers, business owners), phone and laptop use, and empty, wrong or very long input. Please don't just agree with me. Run your own tricky tests on the logic, review the code, README and design, and list real problems by priority. Say what you actually ran and what you couldn't. This version is slightly different and I enhanced it with some additional features and improved design. Don't change any code yet.

### User

Fix only these, then retest. Keep the design otherwise the same.1. "U72200KA2020PTC12345 1" must not become valid. Join spaced pieces only when the space falls between CIN parts (or after the 3 letters of an LLPIN), and show a visible note that spaces were removed.2. PDF and CSV upload must not silently drop broken numbers (short, long, missing a letter, wrong year). Bring them into the list so they show as Invalid. Keep duplicates.3. Handle pasted text like a trailing full stop, brackets, "CIN-", "CIN No.", company names, serial numbers and header rows without adding junk rows. Don't hide anything that looks like a broken number.4. Show every error on the result, not only the first.5. Add LH as Ladakh and keep LA.6. On phones, stop the orb sitting behind the headline and bring the input box higher.7. Remove the unused Spline code.8. Replace the reference PDF in docs with a short reference.md that includes LH and the 1850 rule. Update the README and test counts (all-cases is now 64 valid, 10 invalid).Show me what you ran for each.

