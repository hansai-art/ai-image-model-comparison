// gmi.mjs: submit, wait, save (Node 18 or later)
import { writeFile } from 'node:fs/promises';

const API = 'https://console.gmicloud.ai/api/v1/ie/requestqueue/apikey/requests';
const headers = { Authorization: `Bearer ${process.env.GMI_API_KEY}`, 'Content-Type': 'application/json' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const finished = s => ['success', 'failed', 'cancelled'].includes(s);

export async function generate(model, payload, name) {
  const res = await fetch(API, { method: 'POST', headers, body: JSON.stringify({ model, payload }) });
  if (!res.ok) throw new Error(`${model} HTTP ${res.status} ${await res.text()}`);
  let job = await res.json();
  const id = job.request_id;
  // Some models answer right away, the rest are checked every 3 seconds
  while (!finished(job.status)) {
    await sleep(3000);
    job = await (await fetch(`${API}/${id}`, { headers })).json();
  }
  if (job.status !== 'success') throw new Error(`${model} ${job.status}`);
  const url = job.outcome.media_urls[0].url;
  const file = `${name}.${new URL(url).pathname.split('.').pop()}`;
  await writeFile(file, Buffer.from(await (await fetch(url)).arrayBuffer()));
  return file;
}
