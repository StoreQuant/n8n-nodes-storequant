import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { adDescription } from './resources/ad';
import { brandDescription } from './resources/brand';
import { storeDescription } from './resources/store';

export class StoreQuant implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'StoreQuant',
		name: 'storeQuant',
		icon: {
			light: 'file:../../icons/storequant.svg',
			dark: 'file:../../icons/storequant.dark.svg',
		},
		group: ['input'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Ecommerce competitor intelligence: brands, Meta ads, Shopify stores, tech stacks and signals',
		defaults: {
			name: 'StoreQuant',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'storeQuantApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://api.storequant.com',
			headers: {
				Accept: 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Ad', value: 'ad' },
					{ name: 'Brand', value: 'brand' },
					{ name: 'Store', value: 'store' },
				],
				default: 'brand',
			},
			...adDescription,
			...brandDescription,
			...storeDescription,
		],
	};
}
