import { makeMockHTTPKV } from "./kv-client.js";

const MOCK_BASE_URL = "https://733ac8d5d6e0.ngrok-free.app";
const NAMESPACE = "d4-marketing";
const GROUP = "zipData";

const kv = makeMockHTTPKV({ baseUrl: MOCK_BASE_URL, namespace: NAMESPACE, group: GROUP });

(async () => {
  const item = "95035";
  const value = {
    state: "Montana",
    county: "WHEATLAND",
    dma: 756,
    dma_name: "Billings",
    bc: "West",
    stateCode: "MT"
  };

  console.log(`→ PUT ${NAMESPACE}/${GROUP}/${item}`);
  await kv.putJson({ item, value });

  console.log(`→ GET ${NAMESPACE}/${GROUP}/${item}`);
  const out = await kv.getJson({ item, default_value: {} });
  console.log("Fetched:", out);

  console.log(`→ DELETE ${NAMESPACE}/${GROUP}/${item}`);
  await kv.delete({ item });

  console.log(`→ GET after delete (expect default null)`);
  const after = await kv.getJson({ item, default_value: null });
  console.log("After delete fetched:", after);
})();
