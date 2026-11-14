import { useNavigate } from 'react-router-dom';

export default function useApi(){
    const navigate = useNavigate();

    async function apiFetch(url, options = {}) {
        const response = await fetch(url, {
            credentials: 'include',
            ...options
        });

        if(response.status === 401) {
            navigate('/');
            return null;
        }

        return response;
    }
    return apiFetch;
}