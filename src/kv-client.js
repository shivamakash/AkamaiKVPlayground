// Mock-only KV client (no EdgeKV import)
export class KVClient {
  constructor(impl) { this.impl = impl; }
  getJson(args) { return this.impl.getJson(args); }
  putJson(args) { return this.impl.putJson(args); }
  delete(args)  { return this.impl.delete(args); }
}

export function makeMockHTTPKV({ baseUrl, namespace, group }) {
  const base =
    `${baseUrl}/api/v1/namespaces/${encodeURIComponent(namespace)}` +
    `/groups/${encodeURIComponent(group)}/items`;

  return new KVClient({
    async getJson({ item, default_value = "" }) {
      const res = await fetch(`${base}/${encodeURIComponent(item)}`);
      if (res.status === 200) return res.json();
      if (res.status === 404) return default_value;
      throw new Error(`MockKV GET ${res.status}: ${await res.text()}`);
    },
    async putJson({ item, value }) {
      const res = await fetch(`${base}/${encodeURIComponent(item)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(value ?? {})
      });
      if (res.status === 204) return true;
      throw new Error(`MockKV PUT ${res.status}: ${await res.text()}`);
    },
    async delete({ item }) {
      const res = await fetch(`${base}/${encodeURIComponent(item)}`, {
        method: "DELETE"
      });
      if (res.status === 204) return true;
      throw new Error(`MockKV DELETE ${res.status}: ${await res.text()}`);
    }
  });
}
