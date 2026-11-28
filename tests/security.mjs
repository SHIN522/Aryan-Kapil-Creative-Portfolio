import assert from 'node:assert/strict';
const base=process.env.SECURITY_TEST_URL||'http://127.0.0.1:3000';
const nonces=[];
for(const path of ['/','/about','/creatives/designs','/work/chitti','/not-a-page']){
 const response=await fetch(base+path);const html=await response.text();
 assert.equal(response.status,path==='/not-a-page'?404:200,path);
 const policy=response.headers.get('content-security-policy');
 assert.ok(policy?.includes("frame-ancestors 'none'"),'CSP blocks framing');
 assert.ok(policy.includes("object-src 'none'"),'CSP blocks plugins');
 assert.ok(policy.includes("script-src-attr 'none'"),'CSP blocks event-handler attributes');
 assert.ok(!policy.includes("'unsafe-eval'"),'Production must not allow eval');
 const nonce=policy.match(/'nonce-([^']+)'/)?.[1];assert.ok(nonce,'Per-request script nonce');nonces.push(nonce);
 assert.ok(html.includes(`nonce="${nonce}"`),'HTML scripts use the response nonce');
 assert.equal(response.headers.get('x-frame-options'),'DENY');
 assert.equal(response.headers.get('x-content-type-options'),'nosniff');
 assert.equal(response.headers.get('referrer-policy'),'strict-origin-when-cross-origin');
 assert.ok(response.headers.get('permissions-policy')?.includes('camera=()'));
 assert.equal(response.headers.get('x-powered-by'),null);
 assert.ok(response.headers.get('cache-control')?.includes('no-store'),'Nonce HTML is not cached');
}
assert.equal(new Set(nonces).size,nonces.length,'A fresh nonce for each response');
for(const body of ['{}','{','null']){
 const response=await fetch(base+'/api/contact',{method:'POST',headers:{'Content-Type':'application/json','Origin':'https://example.com'},body});
 assert.equal(response.status,410,'Retired relay always rejects requests');
 const data=await response.json();assert.equal(data.success,false);assert.ok(!('payload' in data));assert.ok(!/position|SyntaxError|stack/i.test(data.error));
}
console.log(`Security regression checks passed: ${base}`);
