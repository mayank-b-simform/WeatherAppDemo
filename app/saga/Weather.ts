import {
  call,
  put,
  race,
  take,
  takeLatest,
  type CallEffect,
  type CancelledEffect
} from 'redux-saga/effects';
import { apiCall } from '../configs';
import { WeatherActions } from '../redux/';
import Services, { type WeatherServiceType } from '../services';
import { WeatherCurrentResponse, ErrorResponse } from '../types';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { ApiResponse } from 'apisauce';

const weatherApi: WeatherServiceType = Services.weatherApi();

// Weather API Call
/**
 * A generator function that handles the success case for the weather request.
 * @param {WeatherCurrentResponse} response - the response from the server.
 * @returns None
 */
function* weatherSuccess(response: WeatherCurrentResponse /*, payload: Record<string, any>*/) {
  yield put(WeatherActions.currentRequestSuccess(response));
}

/**
 * A generator function that handles the failure of a weather attempt.
 * @param {ErrorResponse} error - the error that occurred during the sign in attempt.
 * @returns None
 */
function* weatherFailure(error: ErrorResponse /*, payload: Record<string, any>*/) {
  yield put(WeatherActions.currentRequestFail(error));
}

/**
 * Sign in the user.
 * @param {WeatherServiceType} api - The API service to use.
 * @param {PayloadAction<Record<string, any>>} action - The action to perform.
 * @returns None
 */
function* weather({ payload }: PayloadAction<Record<string, any>>) {
  yield call<
    (
      api: (param: Record<string, any>) => Promise<ApiResponse<WeatherCurrentResponse>>,
      payload: Record<string, any>,
      onSuccess: (response: WeatherCurrentResponse, payload: Record<string, any>) => any,
      onFailure: (error: ErrorResponse, payload: Record<string, any>) => any
    ) => Generator<CallEffect<unknown> | CancelledEffect, void, any>
  >(
    apiCall<Record<string, any>, WeatherCurrentResponse>,
    weatherApi.current,
    payload,
    weatherSuccess,
    weatherFailure
  );
}

/**
 * A generator function that watches for a request and either calls the weather in function, or cancels the request.
 * @param {PayloadAction<Record<string, any>>} action - The action that triggered the generator.
 * @returns None
 */
function* watchWeather(action: PayloadAction<Record<string, any>>) {
  yield race([call(weather, action), take(WeatherActions.currentRequestCancel.toString())]);
}

export default [takeLatest(WeatherActions.currentRequest.toString(), watchWeather)];
