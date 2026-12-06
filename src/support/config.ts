import 'dotenv/config';

export const config = {
  apiUrl: process.env.DEMOBLAZE_API ?? 'https://api.demoblaze.com',
  timeout: Number(process.env.TIMEOUT ?? 15000),
};
