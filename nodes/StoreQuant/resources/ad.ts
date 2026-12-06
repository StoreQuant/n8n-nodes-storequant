import type { INodeProperties } from 'n8n-workflow';
import { adFormatOptions, adStatusOptions, emitData, listFields } from '../shared';

const ad = { resource: ['ad'] };
const search = { ...ad, operation: ['search'] };

export const adDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: ad },
		options: [
			{
				name: 'Search',
				value: 'search',
				action: 'Search ads',
				description: 'Search Meta ads across every tracked brand by copy, format, status and more',
				routing: {
					request: { method: 'GET', url: '/v1/ads' },
					output: { postReceive: [emitData] },
				},
			},
		],
		default: 'search',
	},
	{
		displayName: 'Query',
		name: 'q',
		type: 'string',
		default: '',
		placeholder: 'protein coffee',
		description:
			'Words to find in the ad copy (at least 2 characters). Leave empty to list ads by the filters alone.',
		displayOptions: { show: search },
		routing: {
			send: { type: 'query', property: 'q', value: '={{ $value || undefined }}' },
		},
	},
	...listFields(search),
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: { show: search },
		options: [
			{
				displayName: 'Brand ID',
				name: 'brand_id',
				type: 'string',
				default: '',
				description: "Only this brand's ads (brand UUID or slug)",
				routing: { send: { type: 'query', property: 'brand_id' } },
			},
			{
				displayName: 'Country',
				name: 'country',
				type: 'string',
				default: '',
				placeholder: 'US',
				description: 'Two-letter country code the ad ran in',
				routing: { send: { type: 'query', property: 'country' } },
			},
			{
				displayName: 'Format',
				name: 'format',
				type: 'options',
				options: adFormatOptions,
				default: 'video',
				routing: { send: { type: 'query', property: 'format' } },
			},
			{
				displayName: 'Min Days Active',
				name: 'min_days_active',
				type: 'number',
				typeOptions: { minValue: 0 },
				default: 30,
				description: 'Only ads that have run at least this many days',
				routing: { send: { type: 'query', property: 'min_days_active' } },
			},
			{
				displayName: 'Sort',
				name: 'sort',
				type: 'options',
				options: [
					{ name: 'Highest Outlier', value: 'highest_outlier' },
					{ name: 'Longest Run', value: 'longest_run' },
					{ name: 'Momentum', value: 'momentum' },
					{ name: 'Newest', value: 'newest' },
				],
				default: 'newest',
				routing: { send: { type: 'query', property: 'sort' } },
			},
			{
				displayName: 'Started After',
				name: 'started_after',
				type: 'dateTime',
				default: '',
				description: 'Only ads that started on or after this date',
				routing: {
					send: {
						type: 'query',
						property: 'started_after',
						value: '={{ String($value).slice(0, 10) }}',
					},
				},
			},
			{
				displayName: 'Status',
				name: 'status',
				type: 'options',
				options: adStatusOptions,
				default: 'active',
				routing: { send: { type: 'query', property: 'status' } },
			},
		],
	},
];
