import { defineParameterType } from '@cucumber/cucumber';
import { actorCalled, actorInTheSpotlight } from '@serenity-js/core';

defineParameterType({
  name: 'actor',
  regexp: /the user|[A-Z][a-z]+/,
  transformer: (name: string) => actorCalled(name),
});

defineParameterType({
  name: 'pronoun',
  regexp: /he|she|they|his|her|their/,
  transformer: () => actorInTheSpotlight(),
});
