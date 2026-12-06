import { Then, When } from '@cucumber/cucumber';
import { Ensure, equals } from '@serenity-js/assertions';
import { Actor, actorInTheSpotlight, notes } from '@serenity-js/core';
import { AccountNotes } from '../../src/screenplay/notes/AccountNotes';
import { DemoblazeResponse } from '../../src/screenplay/questions/DemoblazeResponse';
import { SignUp } from '../../src/screenplay/tasks/SignUp';

When('{pronoun} sign(s) up through the signup service', async (actor: Actor) => {
  const credentials = await actor.answer(notes<AccountNotes>().get('credentials'));
  await actor.attemptsTo(SignUp.with(credentials));
});

When('{pronoun} sign(s) up again with the same credentials', async (actor: Actor) => {
  const credentials = await actor.answer(notes<AccountNotes>().get('credentials'));
  await actor.attemptsTo(SignUp.with(credentials), SignUp.with(credentials));
});

Then('the response body should be empty', async () => {
  await actorInTheSpotlight().attemptsTo(Ensure.that(DemoblazeResponse.body(), equals('')));
});
