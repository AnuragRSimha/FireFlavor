import {createSlice} from '@reduxjs/toolkit'

interface HomeState {
    dish_action : {
        liked: boolean,
        trigger_animation: boolean
    },
    current_dish: {
        dishName: string,
        imageUrl: string,
        description: string,
        ingredients: Array<string>
    },
    next_dish: {
        dishName: string,
        imageUrl: string,
        description: string,
        ingredients: Array<string>
    }
}

const initialState: HomeState = {
    dish_action : {
        liked: false,
        trigger_animation: false
    },
    current_dish: {
        dishName: "Spaghetti Carbonara",
        imageUrl: "https://example.com/spaghetti-carbonara.jpg",
        description: "A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper.",
        ingredients: ["Spaghetti", "Eggs", "Pancetta", "Parmesan Cheese", "Black Pepper"]
    },
    next_dish: {
        dishName: "Margherita Pizza",
        imageUrl: "https://example.com/margherita-pizza.jpg",
        description: "A simple yet delicious pizza topped with tomatoes, mozzarella cheese, and fresh basil.",
        ingredients: ["Pizza Dough", "Tomato Sauce", "Mozzarella Cheese", "Fresh Basil"]
    }
}

export const homeSlice = createSlice({
    name: 'home',
    initialState,
    reducers: {
        dish_action: (state, action: {payload: any}) => {
            state.dish_action.liked = action.payload.liked
            state.dish_action.trigger_animation = action.payload.trigger_animation
        },
        setCurrentDish: (state, action: {payload: any}) => {
            state.current_dish = action.payload
        },
        setNextDish: (state, action: {payload: any}) => {
            state.next_dish = action.payload
        }
    }
})

export const {dish_action, setCurrentDish, setNextDish} = homeSlice.actions
export default homeSlice.reducer
