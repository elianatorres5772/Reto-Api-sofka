import { Then, When } from '@cucumber/cucumber';
import { Ensure, startsWith } from '@serenity-js/assertions';
import { Actor, actorInTheSpotlight, notes } from '@serenity-js/core';
import { Credentials } from '../../src/screenplay/models/Credentials';
import { AccountNotes } from '../../src/screenplay/notes/AccountNotes';
import { DemoblazeResponse } from '../../src/screenplay/questions/DemoblazeResponse';
import { LogIn } from '../../src/screenplay/tasks/LogIn';

When('{actor} logs in with password {string}', async (actor: Actor, password: string) => {
  const { username } = await actor.answer(notes<AccountNotes>().get('credentials'));
  await actor.attemptsTo(LogIn.with(new Credentials(username, password)));
});

When(
  '{actor} logs in as a non-existent user with password {string}',
  async (actor: Actor, password: string) => {
    await actor.attemptsTo(LogIn.with(new Credentials(`no_user_${Date.now()}`, password)));
  },
);

When('{actor} logs in sending only the password', async (actor: Actor) => {
  const credentials = await actor.answer(notes<AccountNotes>().get('credentials'));
  await actor.attemptsTo(LogIn.withoutUsername(credentials));
});

When('{actor} logs in without credentials', async (actor: Actor) => {
  await actor.attemptsTo(LogIn.withoutCredentials());
});

Then('the response should contain an authentication token', async () => {
  await actorInTheSpotlight().attemptsTo(
    Ensure.that(DemoblazeResponse.body(), startsWith('Auth_token')),
  );
});
