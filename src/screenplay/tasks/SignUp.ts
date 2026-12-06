import { Task } from '@serenity-js/core';
import { PostRequest, Send } from '@serenity-js/rest';
import { Credentials } from '../models/Credentials';

export const SignUp = {
  with: (credentials: Credentials) =>
    Task.where(
      `#actor signs up as ${credentials.username}`,
      Send.a(PostRequest.to('/signup').with(credentials.toRequestBody())),
    ),
};
