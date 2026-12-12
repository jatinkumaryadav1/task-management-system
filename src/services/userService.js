import api from './api';

const registerUser = async (userData) => {
    return api.post('/user/register-user', userData);
};

const userService = {
    registerUser
};

export default userService;