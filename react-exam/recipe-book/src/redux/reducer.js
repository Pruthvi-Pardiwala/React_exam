const initialState = {
  recipes: [],
};

export default function reducer(state = initialState, action) {
  switch (action.type) {
    case "SET_RECIPES":
      return { ...state, recipes: action.payload };
    default:
      return state;
  }
}