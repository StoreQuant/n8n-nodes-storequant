import type { INodeProperties } from 'n8n-workflow';
import { adFormatOptions, adStatusOptions, brandIdField, emitData, listFields } from '../shared';

const brand = { resource: ['brand'] };
const op = (...operation: string[]) => ({ ...brand, operation });
const brandPath = '/v1/brands/{{ encodeURIComponent($parameter.brandId) }}';

const signalTypes = [
	'active_ads_drop',
	'active_ads_ramp',
	'active_ads_went_dark',
	'ad_champion_fatigue_stop',
	'ad_crossed_30d_survivor',
	'ad_destinations_changed',
	'ads_started',
	'ads_stopped',
	'category_shock',
	'discount_code_verified',
	'format_mix_shift',
	'launch_burst',
	'long_runners_refreshed',
	'market_shock',
	'new_landing_pages',
	'new_pages_linked',
	'new_whitelisting_pairs',
	'offers_started',
	'price_test_started',
	'sale_detected',
	'sku_surge_or_stockout',
	'split_test_started',
];

const titleCase = (s: string) =>
	s
		.split('_')
		.map((w, i) => (i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w))
		.join(' ');

const daysField = (operation: string): INodeProperties => ({
	displayName: 'Days',
	name: 'days',
	type: 'number',
	typeOptions: { minValue: 1, maxValue: 90 },
	default: 30,
	description: 'How many days back to read (1 to 90)',
	displayOptions: { show: op(operation) },
	routing: { send: { type: 'query', property: 'days' } },
});

export const brandDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: brand },
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get a brand',
				description: 'Get one brand with its live ad statistics, traffic and Proven status',
				routing: {
					request: { method: 'GET', url: `=${brandPath}` },
					output: { postReceive: [emitData] },
				},
			},
			{
				name: 'Get Ads',
				value: 'getAds',
				action: 'Get a brand s ads',
				description: "Get the brand's Meta ads, newest first",
				routing: {
					request: { method: 'GET', url: `=${brandPath}/ads` },
					output: { postReceive: [emitData] },
				},
			},
			{
				name: 'Get Changes',
				value: 'getChanges',
				action: 'Get a brand s changes',
				description: 'Get what changed on the brand (ads, store, offers, pages), newest first',
				routing: {
					request: { method: 'GET', url: `=${brandPath}/changes` },
					output: { postReceive: [emitData] },
				},
			},
			{
				name: 'Get Signals',
				value: 'getSignals',
				action: 'Get a brand s signals',
				description:
					"Get the brand's grouped signals (launch bursts, sales, split tests, ramps), newest first",
				routing: {
					request: { method: 'GET', url: `=${brandPath}/signals` },
					output: { postReceive: [emitData] },
				},
			},
			{
				name: 'Get Store Summary',
				value: 'getStoreSummary',
				action: 'Get a brand s store summary',
				description: "Get the brand's Shopify store: products, stock, launches and theme",
				routing: {
					request: { method: 'GET', url: `=${brandPath}/store/summary` },
					output: { postReceive: [emitData] },
				},
			},
			{
				name: 'Get Tech Stack',
				value: 'getTechStack',
				action: 'Get a brand s tech stack',
				description: "Get the tools detected on the brand's site, by category",
				routing: {
					request: { method: 'GET', url: `=${brandPath}/tech-stack` },
					output: { postReceive: [emitData] },
				},
			},
			{
				name: 'Search',
				value: 'search',
				action: 'Search brands',
				description: 'Search brands by name or domain',
				routing: {
					request: { method: 'GET', url: '/v1/brands' },
					output: { postReceive: [emitData] },
				},
			},
		],
		default: 'search',
	},

	// Search
	{
		displayName: 'Query',
		name: 'q',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'allbirds',
		description: 'Brand name or domain to search for',
		displayOptions: { show: op('search') },
		routing: { send: { type: 'query', property: 'q' } },
	},
	...listFields(op('search')),
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: { show: op('search') },
		options: [
			{
				displayName: 'Country',
				name: 'country',
				type: 'string',
				default: '',
				placeholder: 'US',
				description: 'Two-letter country code of the brand',
				routing: { send: { type: 'query', property: 'country' } },
			},
			{
				displayName: 'Preset',
				name: 'preset',
				type: 'options',
				options: [
					{ name: 'Growing', value: 'growing', description: 'Growing Proven DTC brands' },
					{ name: 'Proven', value: 'proven', description: 'Proven DTC brands' },
				],
				default: 'proven',
				routing: { send: { type: 'query', property: 'preset' } },
			},
			{
				displayName: 'Sort',
				name: 'sort',
				type: 'options',
				options: [
					{ name: 'Active Ads', value: 'active_ads' },
					{ name: 'Active Split Tests', value: 'active_split_tests' },
					{ name: 'Monthly Visits', value: 'monthly_visits' },
					{ name: 'Name', value: 'name' },
					{ name: 'New Ads (7 Days)', value: 'new_ads_7d' },
					{ name: 'Revenue (30 Days)', value: 'revenue_30d' },
					{ name: 'Reviews', value: 'reviews' },
				],
				default: 'active_ads',
				routing: { send: { type: 'query', property: 'sort' } },
			},
		],
	},

	// Every operation on one brand
	brandIdField(op('get', 'getAds', 'getChanges', 'getSignals', 'getStoreSummary', 'getTechStack')),

	// Get Ads
	...listFields(op('getAds')),
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: { show: op('getAds') },
		options: [
			{
				displayName: 'Format',
				name: 'format',
				type: 'options',
				options: adFormatOptions,
				default: 'video',
				routing: { send: { type: 'query', property: 'format' } },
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

	// Get Changes
	daysField('getChanges'),

	// Get Signals
	daysField('getSignals'),
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: { show: op('getSignals') },
		options: [
			{
				displayName: 'Signal Type',
				name: 'type',
				type: 'options',
				options: signalTypes.map((value) => ({ name: titleCase(value), value })),
				default: 'ads_started',
				routing: { send: { type: 'query', property: 'type' } },
			},
		],
	},
];
