import 'react-native-url-polyfill/auto';
import { Client, Account, ID, Avatars, Databases } from 'appwrite';

const client = new Client();

client
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT)
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID);

const account = new Account(client);
const avatars = new Avatars(client);
const databases = new Databases(client);

export { client, account, ID, avatars, databases };
