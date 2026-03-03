import { createSlice } from "@reduxjs/toolkit"
import type { DishDetail } from "../../types/DishDetail"


const initialState: DishDetail = {
    id: 0,
    dish_name: "",
    description: "",
    ingredients: "",
    category: "",
    country: "",
    recipe: "",
    imageUrl: "",
}

const dishSlice = createSlice({
  name: "dish",
  initialState: initialState,
  reducers: {
    setCurrentDish: (state, action: { payload: DishDetail }) => {
      state = action.payload
    },
    clearCurrentDish: (state) => {
      state = initialState
    },  
  }
})

export const { setCurrentDish, clearCurrentDish } = dishSlice.actions
export default dishSlice.reducer