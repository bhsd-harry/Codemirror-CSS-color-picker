import config, {browserES10, getOxlintConfig} from '@bhsd/code-standard';

const oxlintConfig = getOxlintConfig([
	{
		ignores: ['**/*.js'],
	},
	...config,
	browserES10,
	{
		files: ['**/*.ts'],
		rules: {
			'@typescript-eslint/no-shadow': [
				2,
				{
					builtinGlobals: true,
					allow: [
						'length',
						'name',
						'Range',
						'Text',
					],
				},
			],
		},
	},
]);

export default oxlintConfig;
