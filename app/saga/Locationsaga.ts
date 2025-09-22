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
import { LocationActions } from '../redux/';
import Services, { type WeatherServiceType } from '../services';
import { ErrorResponse, WeatherLocationResponseItem } from '../types';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { ApiResponse } from 'apisauce';

const weatherApi: WeatherServiceType = Services.weatherApi();

// Locationsaga API Call
/**
 * A generator function that handles the success case for the locationsaga request.
 * @param {WeatherLocationResponseItem[]} response - the response from the server.
 * @returns None
 */
function* locationsagaSuccess(
  response: WeatherLocationResponseItem[] /*, payload: Record<string, any>*/
) {
  yield put(LocationActions.locationRequestSuccess(response));
}

/**
 * A generator function that handles the failure of a locationsaga attempt.
 * @param {ErrorResponse} error - the error that occurred during the sign in attempt.
 * @returns None
 */
function* locationsagaFailure(error: ErrorResponse /*, payload: Record<string, any>*/) {
  yield put(LocationActions.locationRequestFail(error));
}

/**
 * Sign in the user.
 * @param {WeatherServiceType} api - The API service to use.
 * @param {PayloadAction<Record<string, any>>} action - The action to perform.
 * @returns None
 */
function* locationsaga({ payload }: PayloadAction<Record<string, any>>) {
  yield call<
    (
      api: (param: Record<string, any>) => Promise<ApiResponse<WeatherLocationResponseItem[]>>,
      payload: Record<string, any>,
      onSuccess: (response: WeatherLocationResponseItem[], payload: Record<string, any>) => any,
      onFailure: (error: ErrorResponse, payload: Record<string, any>) => any
    ) => Generator<CallEffect<unknown> | CancelledEffect, void, any>
  >(
    apiCall<Record<string, any>, WeatherLocationResponseItem[]>,
    weatherApi.location,
    payload,
    locationsagaSuccess,
    locationsagaFailure
  );
}

/**
 * A generator function that watches for a request and either calls the locationsaga in function, or cancels the request.
 * @param {PayloadAction<Record<string, any>>} action - The action that triggered the generator.
 * @returns None
 */
function* watchLocationsaga(action: PayloadAction<Record<string, any>>) {
  yield race([call(locationsaga, action), take(LocationActions.locationRequestCancel.toString())]);
}

export default [takeLatest(LocationActions.locationRequest.toString(), watchLocationsaga)];
