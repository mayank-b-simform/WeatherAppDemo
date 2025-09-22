import { I18n } from '../translations';

/**
 * Freezes an object to make it immutable.
 * @template T
 * @param {T} obj - The object to freeze.
 * @returns {T} The frozen object.
 */
const freezeStringsObject = <T>(obj: T): T => Object.freeze(obj);

/**
 * Contains translated strings for the Home module.
 */
const Home = freezeStringsObject({
  title: I18n.t('home:title'),
  weather: I18n.t('home:weather'),
  details: I18n.t('home:details'),
  signIn: I18n.t('home:signIn'),
  lightTheme: I18n.t('home:lightTheme'),
  darkTheme: I18n.t('home:darkTheme')
});

/**
 * Contains translated strings for the Weather module.
 */
const Weather = freezeStringsObject({
  wind: I18n.t('weather:wind'),
  windUnit: I18n.t('weather:windUnit'),
  humidity: I18n.t('weather:humidity'),
  humidityUnit: I18n.t('weather:humidityUnit'),
  feelsLike: I18n.t('weather:feelsLike'),
  feelsLikeUnit: I18n.t('weather:feelsLikeUnit'),
  pressure: I18n.t('weather:pressure'),
  pressureUnit: I18n.t('weather:pressureUnit'),
  visibility: I18n.t('weather:visibility'),
  visibilityUnit: I18n.t('weather:visibilityUnit'),
  uvIndex: I18n.t('weather:uvIndex'),
  uvIndexUnit: I18n.t('weather:uvIndexUnit'),
  searchPlaceholder: I18n.t('weather:searchPlaceholder'),
  noDataFound: I18n.t('weather:noDataFound')
});

/**
 * Contains translated strings for the Details module.
 */
const Details = freezeStringsObject({
  title: I18n.t('details:title')
});

/**
 * Contains translated strings for the ApiError module.
 */
const ApiError = freezeStringsObject({
  clientError: I18n.t('apiError:clientError'),
  serverError: I18n.t('apiError:serverError'),
  timeoutError: I18n.t('apiError:timeoutError'),
  connectionError: I18n.t('apiError:connectionError'),
  networkError: I18n.t('apiError:networkError'),
  cancelError: I18n.t('apiError:cancelError'),
  somethingWentWrong: I18n.t('apiError:somethingWentWrong'),
  unexpectedError: I18n.t('apiError:unexpectedError'),
  cancelSagaError: I18n.t('apiError:cancelSagaError'),
  error: I18n.t('apiError:error')
});

/**
 * Contains translated strings for the YupError module.
 */
const YupError = freezeStringsObject({
  requireEmailError: I18n.t('yupError:requireEmailError'),
  invalidEmailError: I18n.t('yupError:invalidEmailError'),
  requirePasswordError: I18n.t('yupError:requirePasswordError'),
  lengthPasswordError: I18n.t('yupError:lengthPasswordError'),
  lowercasePasswordError: I18n.t('yupError:lowercasePasswordError'),
  uppercasePasswordError: I18n.t('yupError:uppercasePasswordError'),
  specialPasswordError: I18n.t('yupError:specialPasswordError'),
  digitPasswordError: I18n.t('yupError:digitPasswordError')
});

/**
 * Contains translated strings for the Auth module.
 */
const Auth = freezeStringsObject({
  hintEmail: I18n.t('auth:hintEmail'),
  hintPassword: I18n.t('auth:hintPassword'),
  btnSignIn: I18n.t('auth:btnSignIn')
});

/**
 * Exporting all the strings in one object..
 * Separate string object like Home, Details & Auth etc...
 * base on your modules dir structure
 * @type {Object.<string, Record<string, string>>}
 */
export default freezeStringsObject({
  Home,
  Weather,
  Details,
  APIError: ApiError,
  YupError,
  Auth
});
