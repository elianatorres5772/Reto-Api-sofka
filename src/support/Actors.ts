import { Actor, Cast, TakeNotes } from '@serenity-js/core';
import { CallAnApi } from '@serenity-js/rest';
import { httpClient } from './httpClient';

export class Actors implements Cast {
  prepare(actor: Actor): Actor {
    return actor.whoCan(CallAnApi.using(httpClient), TakeNotes.usingAnEmptyNotepad());
  }
}
