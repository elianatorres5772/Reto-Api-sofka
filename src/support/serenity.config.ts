import { BeforeAll, setDefaultTimeout } from '@cucumber/cucumber';
import { ArtifactArchiver, configure } from '@serenity-js/core';
import { ConsoleReporter } from '@serenity-js/console-reporter';
import { SerenityBDDReporter } from '@serenity-js/serenity-bdd';
import { Actors } from './Actors';
import { config } from './config';

setDefaultTimeout(config.timeout);

BeforeAll(() => {
  configure({
    actors: new Actors(),
    crew: [
      ConsoleReporter.forDarkTerminals(),
      ArtifactArchiver.storingArtifactsAt(process.cwd(), 'target/site/serenity'),
      SerenityBDDReporter.fromJSON({ specDirectory: 'features' }),
    ],
  });
});
