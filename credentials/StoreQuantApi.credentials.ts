import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class StoreQuantApi implements ICredentialType {
	name = 'storeQuantApi';

	displayName = 'StoreQuant API';

	icon: Icon = { light: 'file:../icons/storequant.svg', dark: 'file:../icons/storequant.dark.svg' };

	documentationUrl = 'https://github.com/felipemichelin/n8n-nodes-storequant#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			placeholder: 'ss_live_...',
			description:
				'Your StoreQuant API key. Create one at https://app.storequant.com/settings/api-keys.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.storequant.com',
			url: '/v1/me',
			method: 'GET',
		},
	};
}
