import { ADD_TODOS, GET_TODOS } from "./actions";

const initialState ={
    data: []
}

export const getAllTodos = () => {
    return dispatch => fetch('./db.json')
        .then(res => res.json())
        .then(result => dispatch(setAllTodos(result)))
}

export const addTodos = text => ({type: ADD_TODOS, payload: text});

const setAllTodos = data => ({type: GET_TODOS ,payload: data});

export function todoReducer (state = initialState, action) {
    let newStore;
    switch (action.type) {
        case ADD_TODOS:
            newStore = {
                ...state,
                data: [...state.data, action.payload],
                
            };
            return newStore;
    
        case GET_TODOS:
            newStore = {
               ...state,
               data: action.payload
            };
            return newStore;
    }
    return state;
}