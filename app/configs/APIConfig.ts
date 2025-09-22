import {
  CancelToken,
  CANCEL_ERROR,
  CLIENT_ERROR,
  CONNECTION_ERROR,
  create,
  NETWORK_ERROR,
  SERVER_ERROR,
  TIMEOUT_ERROR,
  type ApiErrorResponse,
  type ApiResponse,
  type ApisauceInstance
} from 'apisauce';
import { type AxiosRequestConfig, type Method } from 'axios';
import _ from 'lodash';
import { CANCEL } from 'redux-saga';
import { call, type CallEffect, cancelled, type CancelledEffect } from 'redux-saga/effects';
import { Strings, AppEnvConst } from '../constants';
import { formatString, getErrorResponse } from '../utils/CommonUtils';
import { APIErrorType } from './APIConfigTypes';
import { sentryCaptureAPIException } from './SentryConfig';
import type { ErrorResponse } from '../types';

/**
 * It creates an Apisauce instance with a base URL and some headers
 * @param {string} baseURL - The base URL of the API.
 * @returns {ApisauceInstance} - The API instance
 */
function apiConfig(baseURL: string): ApisauceInstance {
  return create({
    baseURL,
    timeout: 120000,
    headers: { 'Cache-Control': 'no-cache', 'Content-Type': 'application/json' }
  });
}

/**
 * Creating two instances of the API. One is authorized and the other is unauthorized.
 * An Apisauce instance with the correct base URL and headers.
 * @param {string} baseURL - the base URL for the API
 * @returns {ApisauceInstance} - the Apisauce instance
 */
export const authorizedAPI: ApisauceInstance = apiConfig(AppEnvConst.apiUrl);
export const unauthorizedAPI: ApisauceInstance = apiConfig(AppEnvConst.apiUrl);

/**
 * Set the headers for the authorized API.
 * @param {Record<string, any>} headers - the headers to set for the authorized API.
 * @returns None
 */
export function setHeaders(headers: Record<string, any>): void {
  authorizedAPI.setHeaders(headers);
}

/**
 * Adds an async request transform to the authorized API.
 * @param {Function} transform - the transform to add to the authorized API.
 * @returns None
 */
authorizedAPI.addAsyncRequestTransform(async (request) => {
  // eslint-disable-next-line no-restricted-syntax
  console.log({ request });

  // TODO: You can add authorization token like below
  // const state = reduxStore?.store?.getState();
  // const authToken = state?.auth?.loginData?.access_token;
  // const token = `Bearer ${authToken}`;
  // request.headers.Authorization = token;
});

/**
 * Monitor/Logs the response from an API call.
 * @param {ApiResponse<any>} response - the response from the API call.
 * @returns None
 */
function APIMonitor(response: ApiResponse<any>) {
  // eslint-disable-next-line no-restricted-syntax
  console.log({ response });
}
authorizedAPI.addMonitor(APIMonitor);
unauthorizedAPI.addMonitor(APIMonitor);

/**
 * Takes in an API response and transforms it into a usable format.
 * It will clear the async storage and redirect to the welcome screen if the response status is 401
 * @param {ApiResponse<any>} response - the API response to transform
 * @returns None
 */
async function asyncResponseTransform(response: ApiResponse<any>) {
  // eslint-disable-next-line no-restricted-syntax
  console.log({ response });

  // TODO: You can add global condition for token expired or internet issue like below
  // if (response.status === 401) {
  //   AsyncStorage.clear();
  //   reset({ index: 0, routes: [{ name: 'WelcomeScreen' }] });
  // } else if (['TIMEOUT_ERROR', 'CONNECTION_ERROR', 'CANCEL_ERROR'].includes(response.problem ?? '')) {
  //   showToast('Please check your internet connectivity.', 'error');
  // }
}
authorizedAPI.addAsyncResponseTransform(asyncResponseTransform);
unauthorizedAPI.addAsyncResponseTransform(asyncResponseTransform);

/**
 * Makes a request to the API with the given config.
 * A function that takes in an object with an api, method, url, params, data, and setting
 * property. It also takes in a source parameter.
 * @property {ApisauceInstance} api - The Apisauce instance that will be used to make the request.
 * @property {Method} method - The HTTP method to use.
 * @property {string} url - The url of the endpoint you're trying to hit.
 * @property {any} data - The data to be sent to the server.
 * @property {Record<string, any>} params - The query parameters to be sent with the request.
 * @property {AxiosRequestConfig<any>} setting - This is an object that contains the following properties:
 * @property {Record<string, any>} paths - The path query parameters to be set with the url.
 * @returns {Promise<ApiResponse<Response>>} - the response from the API
 */
export function apiWithCancelToken<Response>(
  api: ApisauceInstance,
  method: Method,
  url: string,
  args?: Partial<{
    data: any;
    params: Record<string, any>;
    setting: AxiosRequestConfig<any>;
    paths: Record<string, any>;
  }>
): Promise<ApiResponse<Response>> {
  const httpMethod: string = method.toLowerCase();

  const hasData: boolean = ['post', 'put', 'patch'].indexOf(httpMethod) >= 0;
  const source = CancelToken.source();
  let settings = {
    ...(args?.setting || {}),
    headers: {
      ...(args?.setting?.headers ?? {})
    },
    ...(!hasData && args?.params ? { params: args?.params } : {})
  };

  // @ts-ignore
  settings.cancelToken = source.token;

  let finalUrl = url;
  if (!_.isEmpty(args?.paths)) {
    finalUrl = formatString(finalUrl, args!.paths);
  }
  const request: Promise<ApiResponse<Response>> = hasData
    ? // @ts-ignore
      api[httpMethod](finalUrl, args?.data, settings)
    : // @ts-ignore
      api[httpMethod](finalUrl, args?.params ?? {}, settings);
  // @ts-ignore
  request[CANCEL] = () => source.cancel(APIErrorType.USER_CANCELLED_REQUEST);

  return request;
}

/**
 * Handles the error response from the API.
 * @param {ApiErrorResponse<any>} response - the error response from the API.
 * @param {string} defaultMessage - the default message to display if the response does not
 * contain a message.
 * @returns {ErrorResponse} - the error response to be displayed.
 */
function handleClientError(response: ApiErrorResponse<any>, defaultMessage: string): ErrorResponse {
  const { message } = response.data ?? {};
  const messages = message ?? defaultMessage;
  return getErrorResponse(messages);
}

/**
 * Handles the error response from the API.
 * @param {ApiErrorResponse<Response>} response - the error response from the API.
 * @param {string} defaultMessage - the default message to display if the error response is
 * not handled.
 * @returns {ErrorResponse} - the error response to display.
 */
async function handleError(
  response: ApiErrorResponse<any>,
  shouldShowToast: boolean
): Promise<ErrorResponse> {
  let error: ErrorResponse;
  switch (response.problem) {
    case CLIENT_ERROR:
      error = handleClientError(response, Strings.APIError.clientError);
      break;
    case SERVER_ERROR:
      error = handleClientError(response, Strings.APIError.serverError);
      break;
    case TIMEOUT_ERROR:
      error = handleClientError(response, Strings.APIError.timeoutError);
      break;
    case CONNECTION_ERROR:
      error = handleClientError(response, Strings.APIError.connectionError);
      break;
    case NETWORK_ERROR:
      error = handleClientError(response, Strings.APIError.networkError);
      break;
    case CANCEL_ERROR:
      error = handleClientError(response, Strings.APIError.cancelError);
      break;
    default:
      error = handleClientError(response, Strings.APIError.somethingWentWrong);
  }

  if (response.problem !== CANCEL_ERROR && shouldShowToast) {
    /**
     * This is where you can show a toast message to the user
     * You can use a library like react-native-toast-message
     * to show a toast message
     */
  }

  return error;
}

/**
 * Processes the API response and captures any relevant information for error reporting.
 * @param {ApiErrorResponse<Response>} response - The API error response to process.
 * @param {string} url - The URL of the API endpoint that was called.
 */
function processResponseAndCaptureInfo(response: ApiResponse<any, any>) {
  const responseClone = _.cloneDeep(response);
  responseClone?.config && delete responseClone.config;
  responseClone?.headers && delete responseClone.headers;
  if (response?.originalError?.message !== APIErrorType.USER_CANCELLED_REQUEST)
    sentryCaptureAPIException(response?.config?.url, responseClone, response?.data?.message);
}

/**
 * A generator function that calls the given API and handles the response.
 * @param {(...args: any[]) => any} api - The API to call.
 * @param {Request} payload - The payload to send to the API.
 * @param {(response: Response, payload: Request) => any} onSuccess - The function to call when the API call succeeds.
 * @param {(error: ErrorResponse, payload: Request) => any} onFailure - The function to call when the API call fails.
 * @returns None
 */
export function* apiCall<Request, Response>(
  api: (...args: any[]) => any,
  payload: Request,
  onSuccess: (response: Response, payload: Request) => any,
  onFailure: (error: ErrorResponse, payload: Request) => any,
  shouldShowToast: boolean = true
): Generator<CallEffect<unknown> | CancelledEffect, void, any> {
  try {
    const response: ApiResponse<Response, ErrorResponse> = yield call(api, payload);
    if (response.ok) {
      yield* onSuccess(response.data as Response, payload);
    } else {
      const error: ErrorResponse = yield call(handleError, response, shouldShowToast);
      processResponseAndCaptureInfo(response);
      yield* onFailure(error, payload);
    }
  } catch (error: unknown) {
    sentryCaptureAPIException('', null, error);
    yield* onFailure(
      // @ts-ignore
      getErrorResponse(error.message ?? Strings.APIError.somethingWentWrong),
      payload
    );
  } finally {
    // @ts-ignore
    if (yield cancelled()) {
      yield* onFailure(getErrorResponse(Strings.APIError.cancelSagaError), payload);
    }
  }
}

/**
 * A generator function that calls the given api with the given payload and returns the response.
 * @param {(...args: any[]) => any} api - the api to call
 * @param {Request} payload - the payload to pass to the api
 * @returns {Generator<CallEffect<unknown> | CancelledEffect, Response, ErrorResponse>}
 */
export function* apiCallWithReturn<Request, Response>(
  api: (...args: any[]) => any,
  payload: Request,
  shouldShowToast: boolean = true
): Generator<CallEffect<unknown> | CancelledEffect, Response | ErrorResponse, any> {
  try {
    const response: ApiResponse<Response, ErrorResponse> = yield call(api, payload);
    if (response.ok) {
      return (response.data ?? {}) as Response;
    } else {
      const error: ErrorResponse = yield call(handleError, response, shouldShowToast);
      return error;
    }
  } catch {
    return getErrorResponse(Strings.APIError.somethingWentWrong);
  } finally {
    if (yield cancelled()) {
      // eslint-disable-next-line no-unsafe-finally
      return getErrorResponse(Strings.APIError.cancelSagaError);
    }
  }
}
