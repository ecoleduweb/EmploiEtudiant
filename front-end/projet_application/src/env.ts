import { defineEnvVars } from '@sveltejs/kit/env';

// @migration-task Review dynamic environment variables. They accept missing values (`undefined`), add stricter validation where a value is required.
export const variables = defineEnvVars({
	PUBLIC_BASE_URL: { public: true, schema: (input) => input },
	PUBLIC_ENABLED_TELEMETRY: { public: true, schema: (input) => input },
	PUBLIC_RECAPTCHA_KEY: { public: true, schema: (input) => input },
	PUBLIC_TRACE_URL: { public: true, schema: (input) => input },
	PUBLIC_APPLICATION_NAME: { public: true, schema: (input) => input },
	PUBLIC_PUBLIC_MEASUREMENT_ID: { public: true, schema: (input) => input },
	PUBLIC_MESSENGER_APP_ID: { public: true, schema: (input) => input }
});
