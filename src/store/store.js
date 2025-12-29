import {configureStore} from '@reduxjs/toolkit';
import authSlice from './authSlice';

//configureStore is modern way to create redux store

const store=configureStore({
    reducer:{
        auth : authSlice,
    }
});

export default store;