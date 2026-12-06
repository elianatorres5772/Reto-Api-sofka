import { Given, Then } from '@cucumber/cucumber';
import { Ensure, equals } from '@serenity-js/assertions';
import { Actor, actorInTheSpotlight, notes } from '@serenity-js/core';
import { Credentials } from '../../src/screenplay/models/Credentials';
import { AccountNotes } from '../../src/screenplay/notes/AccountNotes';
import { DemoblazeResponse } from '../../src/screenplay/questions/DemoblazeResponse';
import { SignUp } from '../../src/screenplay/tasks/SignUp';

Given(
  '{actor} has a new username with password {string}',
  async (actor: Actor, password: string) => {
    await actor.attemptsTo(
      notes<AccountNotes>().set('credentials', Credentials.withRandomUsername(password)),
    );
  },
);

Given(
  '{actor} is already registered with password {string}',
  async (actor: Actor, password: string) => {
    const credentials = Credentials.withRandomUsername(password);
    await actor.attemptsTo(
      notes<AccountNotes>().set('credentials', credentials),
      SignUp.with(credentials),
      Ensure.that(DemoblazeResponse.status(), equals(200)),
    );
  },
);

Then('the response status code should be {int}', async (status: number) => {
  await actorInTheSpotlight().attemptsTo(Ensure.that(DemoblazeResponse.status(), equals(status)));
});

Then('the response should have the error message {string}', async (message: string) => {
  await actorInTheSpotlight().attemptsTo(
    Ensure.that(DemoblazeResponse.errorMessage(), equals(message)),
  );
});
