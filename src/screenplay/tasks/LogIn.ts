import { Task } from '@serenity-js/core';
import { PostRequest, Send } from '@serenity-js/rest';
import { Credentials } from '../models/Credentials';

export const LogIn = {
  with: (credentials: Credentials) =>
    Task.where(`#actor logs in as ${credentials.username}`,
      Send.a(PostRequest.to('/login').with(credentials.toRequestBody())),
    ),
};