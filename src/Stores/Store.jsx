import { configureStore, combineReducers } from "@reduxjs/toolkit";

/*

state = {
  scroll: {
    recommendedMovies: scroll position
    liveEvents: scroll position
    premieres: scroll position
    promotions: {
      imageWidth:
      currScrollPosition:
    }
  }

  signIn: {
    toggle:
  }
}

*/

function scrollButtonReducer(state = {}, action) {
  switch (action.type) {
    case "RECOMMENDED_MOVIES": {
      return {
        ...state,
        recommendedMovies: action.payload,
      };
    }

    case "LIVE_EVENTS": {
      return {
        ...state,
        liveEvents: action.payload,
      };
    }

    case "PREMIERES": {
      return {
        ...state,
        premieres: action.payload,
      };
    }

    case "PROMOTIONS": {
      return {
        ...state,
        promotions: action.payload,
      };
    }

    default: {
      return state;
    }
  }
}

function signInToggleReducer(state = {}, action) {
  switch (action.type) {
    case "SIGN_IN": {
      return { ...state, toggle: true };
    }

    case "CLOSE": {
      return { ...state, toggle: false };
    }

    default: {
      return state;
    }
  }
}

const rootReducer = combineReducers({
  scroll: scrollButtonReducer,
  signIn: signInToggleReducer,
});

const store = configureStore({
  reducer: rootReducer,
});

export default store;
