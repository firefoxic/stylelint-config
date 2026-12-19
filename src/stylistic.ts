import plugin, { configs } from "@stylistic/stylelint-plugin"
import type { Config } from "stylelint"

let recommended = configs.recommended.customize({ severity: `warning` })

export default {
	plugins: plugin,
	rules: {
		...recommended.rules,
		"at-rule-empty-line-before": [
			`always`,
			{
				except: [
					`blockless-after-same-name-blockless`,
					`first-nested`,
				],
				ignore: [`after-comment`],
				severity: `warning`,
			},
		],
		"comment-empty-line-before": [
			`always`,
			{
				except: [`first-nested`],
				ignore: [`stylelint-commands`],
				severity: `warning`,
			},
		],
		"custom-property-empty-line-before": [
			`always`,
			{
				except: [`after-custom-property`, `first-nested`],
				ignore: [`after-comment`, `inside-single-line-block`],
				severity: `warning`,
			},
		],
		"declaration-empty-line-before": [
			`always`,
			{
				except: [`after-declaration`, `first-nested`],
				ignore: [`after-comment`, `inside-single-line-block`],
				severity: `warning`,
			},
		],
		"rule-empty-line-before": [
			`always`,
			{
				except: [`first-nested`],
				ignore: [`after-comment`],
				severity: `warning`,
			},
		],
	},
	maxWarnings: 0,
	overrides: recommended.overrides,
} satisfies Config
