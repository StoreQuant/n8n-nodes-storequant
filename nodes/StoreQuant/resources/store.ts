import type { INodeProperties } from 'n8n-workflow';

const store = { resource: ['store'] };

export const storeDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: store },
		options: [
			{
				name: 'Enrich',
				value: 'enrich',
				action: 'Enrich store domains',
				description:
					'Get platform, plan, apps, theme, estimated sales and visits, and product counts for up to 50 storefront domains',
				routing: {
					request: { method: 'GET', url: '/v1/stores/enrich' },
					output: {
						// { data: { results: [...] } }: one item per requested domain
						postReceive: [
							{ type: 'rootProperty', properties: { property: 'data' } },
							{ type: 'rootProperty', properties: { property: 'results' } },
						],
					},
				},
			},
		],
		default: 'enrich',
	},
	{
		displayName: 'Domains',
		name: 'domains',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'allbirds.com, ridge.com',
		description: 'One to 50 storefront domains, separated by commas',
		displayOptions: { show: { ...store, operation: ['enrich'] } },
		routing: {
			send: {
				type: 'query',
				property: 'domains',
				value: '={{ String($value).split(",").map((d) => d.trim()).filter(Boolean).join(",") }}',
			},
		},
	},
];
