import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

export default function useApi() {
    const navigate = useNavigate();

    const apiFetch = useCallback(
        async (url, options = {}) => {
            const response = await fetch(url, {
                credentials: 'include',
                ...options
            });

            if (response.status === 401) {
                navigate('/');
                return null;
            }

            return response;
        },
        [navigate]
    );
    return apiFetch;
}
