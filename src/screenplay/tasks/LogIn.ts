import { Task } from '@serenity-js/core';
import { PostRequest, Send } from '@serenity-js/rest';
import { Credentials } from '../models/Credentials';

export const LogIn = {
  with: (credentials: Credentials) =>
    Task.where(
      `#actor logs in as ${credentials.username}`,
      Send.a(PostRequest.to('/login').with(credentials.toRequestBody())),
    ),

  withoutUsername: (credentials: Credentials) =>
    Task.where(
      `#actor logs in sending only the password`,
      Send.a(PostRequest.to('/login').with({ password: credentials.toRequestBody().password })),
    ),

  withoutCredentials: () =>
    Task.where(`#actor logs in without credentials`, Send.a(PostRequest.to('/login').with({}))),
};
