# Dog Yelp Review: The Melodramatic Owner

[![make.fun bounty](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![make.fun rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/ponorogo/dog-yelp-couch-cushion/rank.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/leaderboard)
[![make.fun reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/ponorogo/dog-yelp-couch-cushion/reward.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/leaderboard)

Entry for the make.fun bounty "Your Dog's One-Line Yelp Review of Living With You".

The program writes a single Yelp-style review from the dog's point of view, at most 199 characters, to `entry.txt` in the output directory:

> ★★★★☆ He hides my ball under the couch cushion, calls it 'lost,' then applauds when I find it. Rent is one chewed sock a week; he leaves the hallway light on for my 3 a.m. patrol. Returning nightly.

## How to run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This creates `out/entry.txt` containing the review.

## Requirements

Node.js 22.18 or newer (for native TypeScript support)

## License

MIT
