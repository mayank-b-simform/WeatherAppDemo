import type { ErrorResponse, WeatherCurrentResponse } from '../../types';

/**
 * The state of the current weather fetch process.
 * @typedef {Object} AuthStateType
 * @property {WeatherCurrentResponse | undefined} current - The current object.
 * @property {boolean} isLoading - Whether the current weather fetch process is in progress.
 * @property {ErrorResponse | undefined} error - The error object if there was an error.
 */
export interface WeatherStateType {
  current?: WeatherCurrentResponse;
  isLoading: boolean;
  error?: ErrorResponse;
}

const INITIAL_STATE: WeatherStateType = {
  current: undefined,
  isLoading: false,
  error: undefined
};

export default INITIAL_STATE;
