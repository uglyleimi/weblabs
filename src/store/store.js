import { legacy_createStore as createStore, combineReducers } from 'redux';
import { cartReducer } from './reducers';

const rootReducer = combineReducers({
  cart: cartReducer,
});

export const store = createStore(rootReducer);