const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const { signal, ...fetchOptions } = options;
  const config = {
    headers: { 'Content-Type': 'application/json', ...fetchOptions.headers },
    ...fetchOptions,
    signal,
  };
  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }
  const res = await fetch(url, config);
  const contentType = res.headers.get('content-type');
  const isJson = contentType && contentType.includes('application/json');
  const data = isJson ? await res.json().catch(() => ({})) : await res.text().then(() => ({}));
  if (!res.ok || !isJson) {
    const err = new Error(data.error || `HTTP ${res.status}${!isJson ? ' (non-JSON response)' : ''}`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const api = {
  bundles: {
    list: (params = {}) => {
      const q = new URLSearchParams(params).toString();
      return request(`/bundles${q ? `?${q}` : ''}`);
    },
    create: (body) => request('/bundles', { method: 'POST', body }),
    claim: (bundleId, body) => request(`/bundles/${bundleId}/claim`, { method: 'POST', body }),
    deliver: (bundleId, body) => request(`/bundles/${bundleId}/deliver`, { method: 'POST', body }),
    release: (bundleId, body) => request(`/bundles/${bundleId}/release`, { method: 'POST', body }),
  },
  shelters: {
    list: (params = {}) => {
      const q = new URLSearchParams(params).toString();
      return request(`/shelters${q ? `?${q}` : ''}`);
    },
    get: (shelterId) => request(`/shelters/${shelterId}`),
    create: (body) => request('/shelters', { method: 'POST', body }),
    update: async (shelterId, body) => {
      // Backend bug: PATCH /shelters/{id} routes to wrong handler (returns all shelters)
      // Workaround: do PATCH (ignores response), then GET all shelters and find the one
      await request(`/shelters/${shelterId}`, { method: 'PATCH', body });
      const all = await request(`/shelters`);
      const found = Array.isArray(all) ? all.find(s => s.shelterId === shelterId) : all;
      return found || { shelterId, ...body }; // fallback if not found
    },
  },
  health: () => request('/hello'),
};