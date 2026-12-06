import { Given, Then, When } from '@cucumber/cucumber';
import { Actor, actorInTheSpotlight, notes } from '@serenity-js/core';
import { Ensure, equals } from '@serenity-js/assertions';
import { Credentials } from '../../src/screenplay/models/Credentials';
import { SignUp } from '../../src/screenplay/tasks/SignUp';
import { DemoblazeResponse } from '../../src/screenplay/questions/DemoblazeResponse';

interface AccountNotes {
  credentials: Credentials;
}

Given('{actor} has a new username with password {string}', async (actor: Actor, password: string) => {
  await actor.attemptsTo(
    notes<AccountNotes>().set('credentials', Credentials.withRandomUsername(password)),
  );
});

When('{pronoun} sign(s) up through the signup service', async (actor: Actor) => {
  const credentials = await actor.answer(notes<AccountNotes>().get('credentials'));
  await actor.attemptsTo(SignUp.with(credentials));
});

When('{pronoun} sign(s) up again with the same credentials', async (actor: Actor) => {
  const credentials = await actor.answer(notes<AccountNotes>().get('credentials'));
  await actor.attemptsTo(
    SignUp.with(credentials),
    SignUp.with(credentials),
  );
});

Then('the response status code should be {int}', async (status: number) => {
  await actorInTheSpotlight().attemptsTo(
    Ensure.that(DemoblazeResponse.status(), equals(status)),
  );
});

Then('the response body should be empty', async () => {
  await actorInTheSpotlight().attemptsTo(
    Ensure.that(DemoblazeResponse.body(), equals('')),
  );
});

Then('the response should have the error message {string}', async (message: string) => {
  await actorInTheSpotlight().attemptsTo(
    Ensure.that(DemoblazeResponse.errorMessage(), equals(message)),
  );
});