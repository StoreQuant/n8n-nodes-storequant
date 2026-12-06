import type { IDataObject, INodeProperties, IPostReceiveRootProperty } from 'n8n-workflow';

type Show = Record<string, string[]>;

/** Every StoreQuant answer is `{ data, meta }`: emit `data` (one item per row when it is a list). */
export const emitData: IPostReceiveRootProperty = {
	type: 'rootProperty',
	properties: { property: 'data' },
};

/** The Brand ID parameter every brand operation but Search takes. */
export function brandIdField(show: Show): INodeProperties {
	return {
		displayName: 'Brand ID',
		name: 'brandId',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'ridge',
		description:
			'The brand UUID or its public slug, as Brand > Search returns them in "ID" and "slug"',
		displayOptions: { show },
	};
}

/**
 * Return All / Limit for a list read. The API pages with `limit` (at most 100) and returns the next page's
 * `cursor` in `meta.cursor` until the list ends.
 */
export function listFields(show: Show): INodeProperties[] {
	return [
		{
			displayName: 'Return All',
			name: 'returnAll',
			type: 'boolean',
			displayOptions: { show },
			default: false,
			description: 'Whether to return all results or only up to a given limit',
			routing: {
				send: {
					paginate: '={{ $value }}',
					type: 'query',
					property: 'limit',
					value: '100',
				},
				operations: {
					pagination: {
						type: 'generic',
						properties: {
							continue: '={{ !!$response.body?.meta?.cursor }}',
							// n8n replaces the request's whole qs with this one, so it keeps the query and adds the cursor.
							// The expression resolves to an object at run time; the cast types it as one.
							request: {
								qs: '={{ Object.assign({}, $request.qs, { cursor: $response.body.meta.cursor }) }}' as unknown as IDataObject,
							},
						},
					},
				},
			},
		},
		{
			displayName: 'Limit',
			name: 'limit',
			type: 'number',
			displayOptions: { show: { ...show, returnAll: [false] } },
			typeOptions: { minValue: 1, maxValue: 100 },
			default: 50,
			description: 'Max number of results to return',
			routing: {
				send: { type: 'query', property: 'limit' },
				output: { maxResults: '={{ $value }}' },
			},
		},
	];
}

export const adFormatOptions = [
	{ name: 'Carousel', value: 'carousel' },
	{ name: 'Dynamic (DCO)', value: 'dco' },
	{ name: 'Image', value: 'image' },
	{ name: 'Other', value: 'other' },
	{ name: 'Video', value: 'video' },
];

export const adStatusOptions = [
	{ name: 'Active', value: 'active', description: 'Running now' },
	{ name: 'Inactive', value: 'inactive', description: 'Ended' },
	{
		name: 'Unverified',
		value: 'unverified',
		description: 'Not seen in 7+ days and its brand not fully re-checked since',
	},
];
