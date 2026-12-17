export async function onRequest({ request, env }) {
    const url = new URL(request.url);
    const apiUrl = env.API_URL + url.pathname + url.search;
    return fetch(new Request(apiUrl, request));
}
