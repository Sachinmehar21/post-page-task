import {createSlice,createAsyncThunk } from '@reduxjs/toolkit';

// Simple thunk to fetch posts from API
export const fetchPosts = createAsyncThunk('posts/fetchPosts', async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    return await response.json();
});

const postSlice = createSlice({ 
    name: 'posts',
    initialState: {
        posts: [],
        loading: true,
        currentPage: 1,
        removedPostIds: [],
    },
    reducers: {
        // Change page
        setCurrentPage: (state, action) => {
            state.currentPage = action.payload;
        },
        // Remove post by ID
        removePost: (state, action) => {
            state.removedPostIds.push(action.payload);
        },
    },
    extraReducers: (builder) => {
        builder
        .addCase(fetchPosts.fulfilled, (state, action) => {
            state.posts = action.payload;
            state.loading = false;
        })
    }   
});

export const { setCurrentPage, removePost } = postSlice.actions;
export default postSlice.reducer;