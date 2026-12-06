---
id: 3
date: 2026-12-06
tool: ChatGPT
model: GPT-6
stage: testing
---

# Exchange 03 — Portfolio Website Testing

## 1. User prompt

I have completed the portfolio website and deployed it. Help me document the testing process for my Software Engineering assignment. I have personally tested the language switching, language persistence after refreshing the page, and mobile navigation. Help me record the test results honestly without claiming that another person tested the website.

## 2. AI response

The testing documentation should describe only checks that were actually performed.

The following tests were reported as successfully completed by the student:

| Test | Description | Result |
|---|---|---|
| T-01 | Kazakh language display | PASS |
| T-02 | Russian and English language display | PASS |
| T-04 | Mobile introduction readability | PASS |
| T-14 | Mobile navigation and navigation to Projects | PASS |
| T-15 | Selected language persists after page refresh | PASS |

Other test cases should remain pending until they are actually performed. Do not mark them as PASS based only on assumptions.

Testing was performed manually by the student. No independent tester participated.

## 3. Output used

The testing results were recorded in `docs/tests.csv`. The student also collected screenshots of the website in different languages and on mobile screens.

## 4. Problems found

- Independent testing by another person was not performed.
- Not all planned test cases had confirmed results.
- Some evidence filenames needed to be checked against the actual screenshots stored in `docs/evidence/`.

## 5. Changes made

- Recorded completed tests with their actual results.
- Kept untested cases pending rather than marking them as successful.
- Documented that testing was performed by the student.
- Used screenshots as supporting evidence.

## 6. Verification sources

- `docs/tests.csv`
- `docs/evidence/`
- Public website: https://zhankozha-portfolio.infinityfreeapp.com
- GitHub repository: https://github.com/ZhanQo/tsis01-24B031141
