export const initState = {
    foods: [],
    error: '',
    loading: true

};
export const foodReducer = (state, action) => {
    switch (action.type) {
        case "FETCH_SUCCESS":
            return {
                foods: action.payload,
                error: '',
                loading: false
            };
        case "FETCH_ERROR":
            return {
                foods: [],
                error: 'Failed to fetch foods',
                loading: false
            };
        case "ADD_FOOD":
            return {
                foods: [...state.foods, action.payload],
                error: '',
                loading: false
            };
        case "UPDATE_FOOD":
            return {
                foods: state.foods.map((f) => (f.id === action.payload.id ? action.payload : f)),
                error: '',
                loading: false
            };
        case "DELETE_FOOD":
            return {
                foods: state.foods.filter((f) => f.id !== action.payload),
                error: '',
                loading: false
            };
        default:
            return state;
    }
};