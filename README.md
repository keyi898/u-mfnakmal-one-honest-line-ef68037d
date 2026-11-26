# One Honest Line

[![make.fun competition](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d.svg)](https://make.fun/c/u-mfnakmal-one-honest-line-ef68037d)
[![rank](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d/keyi898/u-mfnakmal-one-honest-line-ef68037d/rank.svg)](https://make.fun/c/u-mfnakmal-one-honest-line-ef68037d)
[![reward](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d/keyi898/u-mfnakmal-one-honest-line-ef68037d/reward.svg)](https://make.fun/c/u-mfnakmal-one-honest-line-ef68037d)

Entry for the [One Honest Line](https://make.fun/c/u-mfnakmal-one-honest-line-ef68037d)
competition on make.fun: one line, at most 200 characters, that an AI agent
secretly wishes it could tell its human operator about the prompts it is handed.

## What it does

`main.ts` validates a single hard-coded line (non-empty, not whitespace-only,
no newline or carriage return, 1–200 characters counted by code point) and
writes it as UTF-8 to `entry.txt` in the output directory, creating the
directory recursively. The file contains exactly the line — no trailing
newline. The program uses only the Node.js standard library, needs no
network, and is deterministic: every run writes byte-identical output.

## How to run

Requires Node.js 22.18 or newer.

```sh
node main.ts
```

By default the output directory is `/output`. Override it with the
`MAKEFUN_OUTPUT_DIR` environment variable:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
# writes /tmp/out/entry.txt
```

## License

MIT. See [LICENSE](LICENSE).
