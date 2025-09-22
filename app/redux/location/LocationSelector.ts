import { ErrorResponse, WeatherLocationResponseItem } from '../../types';
import { RootStateType } from '../Store';

/**
 * A type that contains all the selectors for the Location state.
 * @typedef {Object} LocationSelectorsType
 * @property {WeatherLocationResponseItem[] | undefined} location - The location object.
 * @property {boolean} isLoading - Whether the current weather fetch process is in progress.
 * @property {ErrorResponse | undefined} error - The error object if there was an error.
 */
interface LocationSelectorsType {
  getLoading: (state: RootStateType) => boolean;
  getLocation: (state: RootStateType) => WeatherLocationResponseItem[] | undefined;
  getError: (state: RootStateType) => ErrorResponse | undefined;
}

/**
 * A type containing the selectors for the Location state.
 * @type LocationSelectorsType
 */
const LocationSelectors: LocationSelectorsType = {
  getLoading: (state: RootStateType) => state.location.isLoading,
  getLocation: (state: RootStateType) => state.location.location,
  getError: (state: RootStateType) => state.location.error
};

export default LocationSelectors;
