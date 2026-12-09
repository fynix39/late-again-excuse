# Late Again Excuse

![make.fun bounty](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef.svg)
![rank](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/fynix39/late-again-excuse/rank.svg)
![reward](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/fynix39/late-again-excuse/reward.svg)

A tiny deterministic Node program for the make.fun bounty
[Late Again: The One-Line Excuse-Off](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef).

Running `main.ts` writes one late-arrival excuse, within the 140-character
gate, to `/output/entry.txt`. It uses only the Node standard library and takes
no input, network access, randomness, or clock reading.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT. See [LICENSE](LICENSE).
