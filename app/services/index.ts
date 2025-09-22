import { authorizedAPI, unauthorizedAPI } from '../configs';
import AuthService from './AuthService';
import WeatherService from './WeatherService';

export type { AuthServiceType } from './AuthService';
export type { WeatherServiceType } from './WeatherService';
export * from './Storage';

export default {
  authApi: AuthService(authorizedAPI),
  weatherApi: WeatherService(unauthorizedAPI)
};
