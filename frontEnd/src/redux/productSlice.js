import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import API from "../services/api";

export const getProducts =
  createAsyncThunk(
    "product/getProducts",
    async () => {
      const response =
        await API.get("/products");

      return response.data;
    }
  );

const productSlice = createSlice({
  name: "product",

  initialState: {
    products: [],
    loading: false,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(
        getProducts.pending,
        (state) => {
          state.loading = true;
        }
      )

      .addCase(
        getProducts.fulfilled,
        (state, action) => {
          state.loading = false;

          state.products =
            action.payload;
        }
      )

      .addCase(
        getProducts.rejected,
        (state) => {
          state.loading = false;
        }
      );
  },
});

export default productSlice.reducer;