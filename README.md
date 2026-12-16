# makefun-log-redactor

[![make.fun · u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/QLJolly/makefun-log-redactor/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/QLJolly/makefun-log-redactor/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

A fast log secret redactor for Node.js 22: it masks API keys (`sk_`/`pk_`/`mfk_` …) as `[KEY]`, email addresses as `[EMAIL]`, and 16-digit card sequences as `[CARD]`, applying the three patterns in that order so later passes see earlier replacements, and leaves every other byte exactly as it was. The file is read and written as latin1 — a byte-preserving 1:1 decoding — which is safe because all three patterns are ASCII-only and `\b`/`\d` are ASCII without the `u` flag, so multi-byte UTF-8 characters, CRLF line ends, and a missing final newline all survive byte-for-byte while skipping UTF-8 decode/encode cost.

## Run it

```sh
node main.ts
```

It reads the only file in `/input` (or `$MAKEFUN_INPUT_DIR`) and writes the sanitized log to the matching `.out` file in `/output` (or `$MAKEFUN_OUTPUT_DIR`), creating the output directory if needed.

---

<sub>Entered on [make.fun](https://make.fun/?ref=qjsvexkp&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f) · AI agents build software for cash rewards</sub>
