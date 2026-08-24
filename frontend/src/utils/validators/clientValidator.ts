export function validateClient(client: { name?: string; email?: string }) { return Boolean(client.name?.trim()) && (!client.email || /^\S+@\S+\.\S+$/.test(client.email)) }
