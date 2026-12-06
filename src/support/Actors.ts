import { Actor, Cast, TakeNotes } from '@serenity-js/core';
import { CallAnApi } from '@serenity-js/rest';
import { config } from './config';

export class Actors implements Cast {
  prepare(actor: Actor): Actor {
    return actor.whoCan(
      CallAnApi.at(config.apiUrl),
      TakeNotes.usingAnEmptyNotepad(),
    );
  }
}
