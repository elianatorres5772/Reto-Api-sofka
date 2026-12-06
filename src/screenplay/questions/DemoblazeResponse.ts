import { LastResponse } from '@serenity-js/rest';

export const DemoblazeResponse = {
  status: () =>
    LastResponse.status().describedAs('response status'),

  body: () =>
    LastResponse.body<string>().describedAs('response body'),

  errorMessage: () =>
    LastResponse.body<{ errorMessage?: string }>().errorMessage.describedAs('error message'),
};