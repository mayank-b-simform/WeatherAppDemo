import { all } from 'redux-saga/effects';
import AuthSaga from './AuthSaga';
import Locationsaga from './Locationsaga';
import WeatherSaga from './Weather';

/**
 * The root saga for the application.
 * @returns None
 */
export default function* rootSaga() {
  yield all([...AuthSaga, ...WeatherSaga, ...Locationsaga]);
}
