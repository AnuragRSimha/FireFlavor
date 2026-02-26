import {createSlice} from '@reduxjs/toolkit'


interface Dish {
    dishName: string,
    imageUrl: string,
    description: string,
    ingredients: Array<string>
}

interface DishAction {
    liked: boolean,
    trigger_animation: boolean
}

interface HomeState {
    dish_action: DishAction,
    current_dish: Dish,
    next_dish: Dish
}

const initialState: HomeState = {
    dish_action: {
        liked: false,
        trigger_animation: false
    },
    current_dish: {
        dishName: "Spaghetti Carbonara",
        imageUrl: "https://static01.nyt.com/images/2021/02/14/dining/carbonara-horizontal/carbonara-horizontal-threeByTwoMediumAt2X-v2.jpg?quality=75&auto=webp",
        description: "A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper.",
        ingredients: ["Spaghetti", "Eggs", "Pancetta", "Parmesan Cheese", "Black Pepper"]
    },
    next_dish: {
        dishName: "Margherita Pizza",
        imageUrl: "https://static01.nyt.com/images/2021/02/14/dining/carbonara-horizontal/carbonara-horizontal-threeByTwoMediumAt2X-v2.jpg?quality=75&auto=webp",
        description: "A simple yet delicious pizza topped with tomatoes, mozzarella cheese, and fresh basil.",
        ingredients: ["Pizza Dough", "Tomato Sauce", "Mozzarella Cheese", "Fresh Basil"]
    }
}

export const homeSlice = createSlice({
    name: 'home',
    initialState,
    reducers: {
        dish_action: (state, action: { payload: DishAction }) => {
            state.dish_action.liked = action.payload.liked
            state.dish_action.trigger_animation = action.payload.trigger_animation
        },
        setCurrentDish: (state, action: { payload: Dish }) => {
            state.current_dish = action.payload
        },
        setNextDish: (state, action: { payload: Dish }) => {
            state.next_dish = action.payload
        }
    }
})

export const {dish_action, setCurrentDish, setNextDish} = homeSlice.actions
export default homeSlice.reducer
export type {Dish, DishAction}
