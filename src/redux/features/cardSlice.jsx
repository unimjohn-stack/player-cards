// import { Cards } from "../player";
import { Cards } from "../../player";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items : Cards
}

const cardSlice = createSlice({
    name: 'cards',
    initialState,
    reducers:{}
})

export default cardSlice.reducer