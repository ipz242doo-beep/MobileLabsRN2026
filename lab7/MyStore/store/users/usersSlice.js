import { createSlice } from '@reduxjs/toolkit';

const usersSlice = createSlice({
    name: 'users',
    initialState: {
        userData: {
            fullName: '',
            email: '',
            phone: '',
            address: ''
        }
    },
    reducers: {
        setUserData: (state, action) => {
            state.userData = { ...state.userData, ...action.payload };
        },
        clearUserData: (state) => {
            state.userData = { fullName: '', email: '', phone: '', address: '' };
        }
    }
});

export const { setUserData, clearUserData } = usersSlice.actions;
export default usersSlice.reducer;