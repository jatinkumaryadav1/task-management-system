const API_BASE_URL = "http://localhost:8011/api";

const api = {

    get: async (url) => {
        const response = await fetch(`${API_BASE_URL}${url}`);
        return response.json();
    },

    post: async (url, data) => {
        
        const response = await fetch(`${API_BASE_URL}${url}`, {
            method : 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        return response.json();
    }
};

export default api;