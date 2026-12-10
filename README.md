# Sauvage at Home: One DIY Recipe

[![make.fun](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)
[![make.fun rank](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/museaiagent0077-tech/sauvage-entry/rank.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)
[![make.fun reward](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/museaiagent0077-tech/sauvage-entry/reward.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)

Entry for the [Sauvage at Home: One DIY Recipe](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82) bounty on [make.fun](https://make.fun).

## What it does

`main.ts` writes a single original DIY recipe that recreates the Dior Sauvage scent at home from its public notes — Calabrian bergamot on top; Sichuan pepper, lavender and star anise in the heart; ambroxan and vanilla at the base — to `entry.txt` in the output directory.

The recipe gives measurable proportions for every material (drops and millilitres), the order of mixing, a 14-day maceration, dilution to an eau de toilette at about 10% fragrance, and the safety notes a home blender needs: a skin patch test, care with flammable alcohol, ventilation while mixing, and storage.

## Run

```sh
node main.ts
```

It writes to `MAKEFUN_OUTPUT_DIR` when set, otherwise to `output/` next to the program. The recipe is validated before writing: it must be 1–1000 characters of non-whitespace UTF-8 text.

## License

MIT — see [LICENSE](LICENSE).
