import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/api";

// Get all restaurants
export const getRestaurants = createAsyncThunk(
  "restaurants/getRestaurants",
  async (keyword = "", { rejectWithValue }) => {
    console.log("✅ getRestaurants called");
    try {
      console.log("Calling Restaurants API...");

      const { data } = await api.get(`/v1/eats/stores?keyword=${keyword}`);

      console.log("API Response:", data);

      return {
        restaurants: data.restaurant || data.data || [],
        count: data.count || data.results || 0,
      };
    } catch (error) {
      console.error("Restaurant API Error:", error);

      return rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

// Create restaurant
export const createRestaurant = createAsyncThunk(
  "restaurants/createRestaurant",
  async (restaurantData, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/v1/eats/stores", restaurantData);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

// Delete restaurant
export const deleteRestaurant = createAsyncThunk(
  "restaurants/deleteRestaurant",
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await api.delete(`/v1/eats/stores/${id}`);

      return {
        id,
        message: data.message,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

// Analyze Reviews
export const analyzeReviews = createAsyncThunk(
  "restaurants/analyzeReviews",
  async (id, { rejectWithValue }) => {
    try {
      console.log("Calling API for restaurant:", id);

      const { data } = await api.put(
        `/v1/ai/admin/restaurants/${id}/analyze`
      );

      console.log("API Response:", data);

      return {
        restaurantId: id,
        aiData: data.aiData,
      };
    } catch (error) {
      console.log("Analyze Error:", error);

      return rejectWithValue(
        error.response?.data?.message || error.message || "AI failed"
      );
    }
  }
);