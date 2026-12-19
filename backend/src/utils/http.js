export const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,PATCH,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type,Authorization",
  "Content-Type": "application/json"
};

export const ok = (body) => ({
  statusCode: 200,
  headers: CORS_HEADERS,
  body: JSON.stringify(body)
});

export const created = (body) => ({
  statusCode: 201,
  headers: CORS_HEADERS,
  body: JSON.stringify(body)
});

export const badRequest = (message) => ({
  statusCode: 400,
  headers: CORS_HEADERS,
  body: JSON.stringify({ error: message })
});

export const notFound = (message) => ({
  statusCode: 404,
  headers: CORS_HEADERS,
  body: JSON.stringify({ error: message })
});

export const conflict = (message) => ({
  statusCode: 409,
  headers: CORS_HEADERS,
  body: JSON.stringify({ error: message })
});

export const serverError = (message) => ({
  statusCode: 500,
  headers: CORS_HEADERS,
  body: JSON.stringify({ error: message })
});

export const parseBody = (event) => {
  try {
    return event.body ? JSON.parse(event.body) : null;
  } catch {
    return null;
  }
};

export const getPathParam = (event, name) => event.pathParameters?.[name];
export const getQueryParam = (event, name) => event.queryStringParameters?.[name];