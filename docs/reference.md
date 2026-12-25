# CIN and LLPIN format reference

Codes compiled from unofficial sources, last checked 24 December 2026.

## CIN (company): 21 characters

Example: `L17110MH1973PLC019786`

| Characters | Part | Rule |
|---|---|---|
| 1 | Listing status | `L` listed, `U` unlisted |
| 2–6 | Industry (NIC) code | 5 digits |
| 7–8 | State or ROC code | See the state list below |
| 9–12 | Year of incorporation | 4 digits, from **1850** to the current year |
| 13–15 | Company type | See the type list below |
| 16–21 | Registration number | 6 digits, not `000000` (practical rule) |

The year rule starts at **1850**. Years before 1850 and future years are invalid, for example `1200` or `1849`.

## State and ROC codes

| Codes | State or union territory |
|---|---|
| AN | Andaman and Nicobar Islands |
| AP | Andhra Pradesh |
| AR | Arunachal Pradesh |
| AS | Assam |
| BR | Bihar |
| CH | Chandigarh |
| CG, CT | Chhattisgarh |
| DN, DD | Dadra and Nagar Haveli and Daman and Diu |
| DL, DC | Delhi |
| GA | Goa |
| GJ | Gujarat |
| HR | Haryana |
| HP | Himachal Pradesh |
| JK | Jammu and Kashmir |
| JH | Jharkhand |
| KA | Karnataka |
| KL | Kerala |
| LA, LH | Ladakh |
| LD | Lakshadweep |
| MP | Madhya Pradesh |
| MH, PN, MR, ME | Maharashtra |
| MN | Manipur |
| ML | Meghalaya |
| MZ | Mizoram |
| NL | Nagaland |
| OD, OR | Odisha |
| PY | Puducherry |
| PB | Punjab |
| RJ | Rajasthan |
| SK | Sikkim |
| TN, TZ | Tamil Nadu |
| TG, TS | Telangana |
| TR | Tripura |
| UP, UW | Uttar Pradesh |
| UK, UR, UT | Uttarakhand |
| WB, WR | West Bengal |

ROC codes: `PN` Pune, `TZ` Coimbatore, `UW` Uttar Pradesh-II (Noida), `WR` Kolkata-II, `DC` Delhi-II, `MR` Mumbai-II, `ME` Nagpur. No official MCA code list was found; some sources state that companies under ROC Nagpur still carry `MH`.

## Company type codes

| Code | Meaning |
|---|---|
| PTC | Private limited company |
| PLC | Public limited company |
| OPC | One person company |
| GOI | Central government company |
| SGC | State government company |
| NPL | Not-for-profit (Section 8) company |
| FTC | Private subsidiary of a foreign company |
| FLC | Public financial lease company (descriptions vary between sources) |
| ULL | Public company with unlimited liability |
| ULT | Private company with unlimited liability |
| GAP | General association, public |
| GAT | General association, private |

## LLPIN

Three letters, a hyphen and four digits, for example `AAB-1234`. It is a serial number: it has no state, year, industry or type. An LLP is always unlisted. State and incorporation date come from MCA records. `0000` is treated as invalid (a practical rule).

## FCRN

Foreign company numbers are `F` followed by 5 digits. They are identified as FCRN, not CIN or LLPIN.

## Limits of format checking

A correct format does not prove that an entity exists or is active. Details in a CIN reflect what was recorded when it was issued. Confirm against MCA records. A format check also cannot tell an LLPIN apart from other text of the same shape, such as `ISO-9001`.

## Sources consulted

- https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html
- https://protax.co.in/guide/new-roc-jurisdictions-2026-company-llp-mapping
- https://www.filesure.in/company/dssr-enterprises-private-limited/U77309UW2026PTC261411
- https://www.filesure.in/company/rahane-entertainment-private-limited/U60200UW2026PTC259332
- https://tracxn.com/d/legal-entities/india/newerax-private-limited/__4mwlmjNSfl0rULtkN_FfoWSpW5I
