// src/store.js
import { createStore, combineReducers } from 'redux';
import { modelReducer, formReducer } from 'react-redux-form';

const initialUserState = {
  name: '',
  email: ''
};

const store = createStore(
  combineReducers({
    user: modelReducer('user', initialUserState),
    userForm: formReducer('user', initialUserState),
  })
);

export default store;
