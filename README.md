# YKI-B2

An offline Finnish learning and YKI practice app. Open `index.html` in a browser.

## 120 Learning Topics

Open **120 Learning Topics** from the home screen. Study the five parts at your own pace:

| Part | Focus | Topics | Suggested level |
| --- | --- | ---: | --- |
| 1 | Language foundations | 15 | A1 |
| 2 | Essential vocabulary | 25 | A1–A2 |
| 3 | Daily conversations | 25 | A1–B1 |
| 4 | Grammar & sentences | 25 | A1–B2 |
| 5 | Professional & advanced communication | 30 | B1–B2+ |
| | Total | **120** | |

Each topic includes a visual cue, practical English explanation, key Finnish words and patterns, a translated example, and a short exercise with a revealable model answer. Use the search to find words in either language, mark completed topics, and move between lessons.

Progress is saved in browser storage when available and is included in the existing progress export. The Finnish playback uses an installed local Finnish speech voice if available. The curriculum is original practice material, not an official YKI syllabus or a guaranteed proficiency grade.

Run the new content and navigation tests with:

```sh
node --test tests/topics.test.cjs
```
