import { createSlice, Draft, PayloadAction } from '@reduxjs/toolkit';
import { ErrorResponse, WeatherLocationResponseItem } from '../../types';
import INITIAL_STATE, { LocationStateType } from './LocationInitial';

/**
 * A reducer for the sign in request action.
 * @param {Draft<LocationStateType>} _state - The current state of the auth reducer.
 * @param {PayloadAction<WeatherLocationResponseItem[] | undefined>} _action - The action to handle.
 * @returns None
 */
function locationRequest(
  state: Draft<LocationStateType>,
  _action: PayloadAction<Record<string, any> | undefined>
): void {
  state.isLoading = true;
}

/**
 * A function that cancels the sign in request.
 * @returns None
 */
function locationRequestCancel(): void {}

/**
 * Updates the user state with the user response from the server.
 * @param {Draft<LocationStateType>} state - The current state of the application.
 * @param {PayloadAction<WeatherLocationResponseItem[] | undefined>} action - The action to be performed.
 * @returns None
 */
function locationRequestSuccess(
  state: Draft<LocationStateType>,
  action: PayloadAction<WeatherLocationResponseItem[] | undefined>
): void {
  state.isLoading = false;
  state.location = action.payload;
  state.error = undefined;
}

/**
 * Updates the user state with the user response from the server.
 * @param {Draft<LocationStateType>} state - The current state of the application.
 * @param {PayloadAction<WeatherLocationResponseItem[] | undefined>} action - The action to be performed.
 * @returns None
 */
function locationRequestFail(
  state: Draft<LocationStateType>,
  action: PayloadAction<ErrorResponse | undefined>
): void {
  state.isLoading = false;
  state.error = action.payload;
}

/**
 * Creating a Location slice of the redux store
 */
const LocationSlice = createSlice({
  name: 'Location',
  initialState: INITIAL_STATE,
  reducers: {
    locationRequest,
    locationRequestCancel,
    locationRequestSuccess,
    locationRequestFail
  },
  extraReducers: () => {}
});

/* Exporting the reducer function that will be used in the root reducer. */
export const LocationReducer = LocationSlice.reducer;

/**
 * Creates an object with all of the actions for the Location slice.
 * @returns {Object} - An object with all of the actions for the Location slice.
 */
export const LocationActions = { ...LocationSlice.actions };
