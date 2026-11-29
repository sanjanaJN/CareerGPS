export async function postAI(endpoint, payload) {
  const res = await fetch(`/api/${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Request to /api/${endpoint} failed (${res.status}): ${text || res.statusText}`);
  }

  return res.json();
}
