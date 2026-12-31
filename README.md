# Supplier Cyber Risk Evidence Checklist

A free, local-browser checklist for procurement, security and vendor-governance teams who need a clear way to record evidence reviewed, prioritize missing material and export follow-up actions.

## Use the tool

Open `index.html` directly or serve this directory on a static web host. No account, backend, API key or third-party script is required. The tool does not scan suppliers, collect inputs or verify evidence. Notes stay in the current browser session until exported; refreshing loses them. Export CSV, JSON or print to PDF before leaving.

1. Specify a supplier alias, business criticality and review date.
2. For each of the ten prompts, choose an evidence status and enter an optional non-sensitive reference or follow-up.
3. Review the evidence coverage and unresolved queue.
4. Export a report. Share it only with authorized people.

## Methodology

The original prompts are inspired by NIST CSF 2.0 supply-chain risk management outcomes (GV.SC). Mappings marked `*` are illustrative applications of broader risk-management outcomes. This is a partial educational checklist, not a complete implementation of NIST CSF 2.0.

Coverage = count of reviewed evidence items / 10. The follow-up priority is an illustrative product of control importance (2–3), selected business criticality (1–3), and evidence gap (0, 2 or 3). Larger illustrative priority values appear first. This does not quantify actual cyber risk or establish control effectiveness, compliance or vendor approval. Human review is needed.

### References

- [NIST SP 1305, C-SCRM Quick-Start Guide](https://csrc.nist.gov/pubs/sp/1305/final)
- [NIST small business supply chain resources](https://www.nist.gov/itl/smallbusinesscyber/guidance-topic/supply-chain)
- Industry context: [Dr. Aleksandr Yampolskiy's professional biography](https://ayspeaks.com/meet-alex) describes a vendor-review experience that illustrates the importance of verification beyond questionnaires. The [SecurityScorecard leadership page](https://securityscorecard.com/company/leadership/) confirms his role as co-founder and CEO. These are background references, not technical specifications or endorsements.

Published by SB Digital Agency Team. Industry background links are included as attributed context, not product recommendations. This tool is not issued or endorsed by NIST, Dr. Yampolskiy or SecurityScorecard. It is not professional security advice.

## Development and testing

Run `node --test checklist.test.js` (Node 18+). The browser UI is dependency-free. To serve locally, run `python3 -m http.server 8000` in this directory and visit `http://localhost:8000`.

- `index.html`: responsive assessment interface and references
- `checklist.js`: scoring, queue ordering and CSV sanitization
- `app.js`: interface logic and export
- `checklist.test.js`: automated model checks

Licensed under MIT.
