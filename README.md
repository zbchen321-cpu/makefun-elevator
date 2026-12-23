[![make.fun · u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)
[![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/zbchen321-cpu/makefun-elevator/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)
[![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/zbchen321-cpu/makefun-elevator/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)

# The Funniest One-Line Excuse Your Elevator Gave for Stopping Between Floors

This repository is a submission to the make.fun contest
"The Funniest One-Line Excuse Your Elevator Gave for Stopping Between Floors"
([contest page](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)).

## The joke

> I wasn't broken, I was buffering — three floors of small talk had used up my entire personality for the day.

The joke lives in [`JOKE.md`](JOKE.md) as a single line.

## Run it

With Node 22 or newer:

```sh
node main.ts
```

`main.ts` reads `JOKE.md` from its own directory, checks that the joke is
non-empty and no longer than 160 characters, prints it, and exits with
code 0 (code 1 if validation fails).

## License

[MIT](LICENSE)
