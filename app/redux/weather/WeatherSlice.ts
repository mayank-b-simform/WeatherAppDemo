import { createSlice, type Draft, type PayloadAction } from '@reduxjs/toolkit';
import INITIAL_STATE, { type WeatherStateType } from './WeatherInitial';
import type { ErrorResponse, WeatherCurrentResponse } from '../../types';

/**
 * A reducer for the sign in request action.
 * @param {Draft<AuthStateType>} _state - The current state of the auth reducer.
 * @param {PayloadAction<SignInRequest | undefined>} _action - The action to handle.
 * @returns None
 */
function currentRequest(
  state: Draft<WeatherStateType>,
  _action: PayloadAction<Record<string, any> | undefined>
): void {
  state.isLoading = true;
}

/**
 * A function that cancels the sign in request.
 * @returns None
 */
function currentRequestCancel(): void {}

/**
 * Updates the user state with the user response from the server.
 * @param {Draft<WeatherStateType>} state - The current state of the application.
 * @param {PayloadAction<WeatherCurrentResponse | undefined>} action - The action to be performed.
 * @returns None
 */
function currentRequestSuccess(
  state: Draft<WeatherStateType>,
  action: PayloadAction<WeatherCurrentResponse | undefined>
): void {
  state.isLoading = false;
  state.current = action.payload;
  state.error = undefined;
}

/**
 * Updates the user state with the user response from the server.
 * @param {Draft<WeatherStateType>} state - The current state of the application.
 * @param {PayloadAction<UserResponse | undefined>} action - The action to be performed.
 * @returns None
 */
function currentRequestFail(
  state: Draft<WeatherStateType>,
  action: PayloadAction<ErrorResponse | undefined>
): void {
  state.isLoading = false;
  state.error = action.payload;
}

/**
 * Creating a auth slice of the redux store
 * @param {WeatherStateType} state - The current state of the auth reducer.
 * @param {Action} action - The action to handle.
 * @returns {WeatherStateType} The new state of the auth reducer.
 */
const WeatherSlice = createSlice({
  name: 'Weather',
  initialState: INITIAL_STATE,
  reducers: {
    currentRequest,
    currentRequestCancel,
    currentRequestSuccess,
    currentRequestFail
  },
  extraReducers: () => {}
});

/* Exporting the reducer function that will be used in the root reducer. */
export const WeatherReducer = WeatherSlice.reducer;

/**
 * Creates an object with all of the actions for the Weather slice.
 * @returns {Object} - An object with all of the actions for the Weather slice.
 */
export const WeatherActions = { ...WeatherSlice.actions };
