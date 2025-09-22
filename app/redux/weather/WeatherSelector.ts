import type { ErrorResponse, WeatherCurrentResponse } from '../../types';
import type { RootStateType } from '../Store';
/**
 * A type that contains all the selectors for the Weather state.
 * @typedef {Object} WeatherSelectorsType
 * @property {(state: RootStateType) => boolean} getLoading - The selector for the loading state.
 * @property {(state: RootStateType) => WeatherCurrentResponse | undefined} getCurrent - The selector for the user.
 * @property {(state: RootStateType) => ErrorResponse | undefined} getError - The selector for the error.
 */
interface WeatherSelectorsType {
  getLoading: (state: RootStateType) => boolean;
  getCurrent: (state: RootStateType) => WeatherCurrentResponse | undefined;
  getError: (state: RootStateType) => ErrorResponse | undefined;
}

/**
 * A type containing the selectors for the Weather state.
 * @type WeatherSelectorsType
 */
const WeatherSelectors: WeatherSelectorsType = {
  getLoading: (state: RootStateType): boolean => state.weather.isLoading,
  getCurrent: (state: RootStateType): WeatherCurrentResponse | undefined => state.weather.current,
  getError: (state: RootStateType): ErrorResponse | undefined => state.weather.error
};

export default WeatherSelectors;
