
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

import { applyMiddleware, combineReducers, createStore } from 'redux';
import { composeWithDevTools } from '@redux-devtools/extension';
import { Provider } from 'react-redux';
import {thunk} from 'redux-thunk';
import { todoReducer } from './store/todoReducer.js';

const rootReducer = combineReducers ({
  todos: todoReducer,
});

const composedEnhancers = composeWithDevTools(applyMiddleware(thunk));

const store = createStore(rootReducer, composedEnhancers);


createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
)
