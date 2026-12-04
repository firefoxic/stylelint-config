import type { Config } from "stylelint"

import stylistic from "./stylistic.js"
import syntactic from "./syntactic.js"

export default {
	...syntactic,
	...stylistic,
	plugins: [
		...(syntactic.plugins ?? []),
		...(stylistic.plugins ?? []),
	],
	overrides: [
		...((syntactic as Config).overrides ?? []),
		...(stylistic.overrides ?? []),
	],
	rules: {
		...syntactic.rules,
		...stylistic.rules,
	},
} satisfies Config
