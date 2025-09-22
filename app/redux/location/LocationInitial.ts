import { ErrorResponse, WeatherLocationResponseItem } from '../../types';

/**
 * The state of the current weather fetch process.
 * @typedef {Object} AuthStateType
 * @property {WeatherLocationResponseItem[] | undefined} current - The current object.
 * @property {boolean} isLoading - Whether the current weather fetch process is in progress.
 * @property {ErrorResponse | undefined} error - The error object if there was an error.
 */
export interface LocationStateType {
  location?: WeatherLocationResponseItem[];
  isLoading: boolean;
  error?: ErrorResponse;
}

const INITIAL_STATE: LocationStateType = {
  location: [],
  isLoading: false,
  error: undefined
};

export default INITIAL_STATE;
