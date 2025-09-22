import { apiWithCancelToken } from '../configs';
import { APIConst } from '../constants';
import type { WeatherCurrentResponse, WeatherLocationResponseItem } from '../types';
import type { ApiResponse, ApisauceInstance } from 'apisauce';

export interface WeatherServiceType {
  current: (param: Record<string, any>) => Promise<ApiResponse<WeatherCurrentResponse>>;
  location: (param: Record<string, any>) => Promise<ApiResponse<WeatherLocationResponseItem[]>>;
}

/**
 * Creates an WeatherServiceType object that can be used to auth module API.
 * @param {ApisauceInstance} api - The Api object to use for the API calls.
 * @returns {WeatherServiceType} - An object that can be used to auth module API.
 */
const weatherService = (api: ApisauceInstance) => (): WeatherServiceType => {
  /**
   * Signs in the user with the given credentials.
   * @param {CurrentReqest} param - The credentials to sign in with.
   * @returns {Promise<ApiResponse<WeatherCurrentResponse>>} - The response from the server.
   */
  function current(param: Record<string, any>): Promise<ApiResponse<WeatherCurrentResponse>> {
    return apiWithCancelToken<WeatherCurrentResponse>(api, 'GET', APIConst.current, {
      params: { ...param, key: 'f82ecf2c838342bc8d475522252209' }
    });
  }

  /**
   * Signs in the user with the given credentials.
   * @param {LocationReqest} param - The credentials to sign in with.
   * @returns {Promise<ApiResponse<WeatherLocationResponseItem[]>>} - The response from the server.
   */
  function location(
    param: Record<string, any>
  ): Promise<ApiResponse<WeatherLocationResponseItem[]>> {
    return apiWithCancelToken<WeatherLocationResponseItem[]>(api, 'GET', APIConst.location, {
      params: { ...param, key: 'f82ecf2c838342bc8d475522252209' }
    });
  }

  return {
    current,
    location
  };
};

export default weatherService;
