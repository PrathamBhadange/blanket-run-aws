/**
 * Example Lambda handler
 * @param {Object} event - API Gateway event
 * @returns {Object} HTTP response
 */
export const helloHandler = async (event) => {
  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: 'Blanket Run API', timestamp: new Date().toISOString() })
  };
};