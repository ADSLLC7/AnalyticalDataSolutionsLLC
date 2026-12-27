import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import { once } from "node:events";
import { setTimeout as pause } from "node:timers/promises";

async function test(configured) {
  const port = configured ? 3411 : 3412;
  const base = "http://127.0.0.1:" + port;
  const password = crypto.randomUUID();
  const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], {
    env: { PATH:process.env.PATH, NEXT_TELEMETRY_DISABLED:"1", ADS_FIXTURES:"1",
      ...(configured ? {ADMIN_USER:"test", ADMIN_PASS:password} : {}) },
    stdio:"inherit",
  });
  const auth = { authorization:"Basic "+Buffer.from("test:"+password).toString("base64"), origin:base };
  async function check(path, expected, method="GET", headers={}, data) {
    const result = await fetch(base+path, {method,headers,body:data, redirect:"manual"});
    assert.equal(result.status,expected,method+" "+path+" returned "+result.status);
    return result;
  }
  try {
    for (let attempt=0;attempt<100;attempt++) {
      if (server.exitCode !== null) throw Error("Server failed");
      try { await fetch(base+"/api/jobs"); break; } catch { await pause(150); }
    }
    for (const path of ["/dashboard/jobs","/dashboard/posts","/dashboard/applicants","/api/applications","/api/applications/no-id/resume"]) {
      await check(path,401);
      await check(path,401,"GET",{authorization:"Basic invalid"});
      await check(path,configured ? path.endsWith("resume") ? 404 : 200 : 401,"GET",auth);
    }
    for (const path of ["/api/jobs","/api/posts"]) {
      await check(path,401,"POST");
      await check(path,configured?403:401,"POST",{...auth,origin:"https://example.invalid"});
      for (const method of ["DELETE","PATCH"]) await check(path+"/test",401,method);
    }
    if (!configured) return;
    for (const path of ["/login","/dashboard","/api/auth/request-otp","/api/auth/verify-otp","/api/cc-rules","/api/cc-rules/test","/api/send","/api/send-history"]) {
      await check(path,404);
      if (path.startsWith("/api")) await check(path,404,"POST");
    }
    await check("/api/contact",400,"POST",{},"{}");
    await check("/api/applications",400,"POST",{},new FormData());
    const job = {id:"fixture-engineer",title:"Data engineer (synthetic)",location:"Texas",summary:"Maintain data pipelines for a sample reporting system.",practice:"Data Engineering",responsibilities:["Review pipeline logs."],qualifications:["SQL experience."]};
    await check("/api/jobs",201,"POST",auth,JSON.stringify(job));
    await check("/api/jobs",201,"POST",auth,JSON.stringify({...job,id:"fixture-closed",status:"closed"}));
    await check("/api/jobs/fixture-closed",404);
    assert(!(await (await check("/api/jobs",200)).json()).some(j=>j.status!=="open"));
    await check("/api/jobs/fixture-engineer",200);
    await check("/api/jobs/fixture-engineer",200,"PATCH",auth,'{"status":"open"}');
    await check("/api/posts",201,"POST",auth,JSON.stringify({
      date: "2025-12-01", slug: "test-note", tag: "Data engineering",
      title: "When a daily report misses a file",
      author: "ADS · Preview example",
      excerpt: "A practical check for distinguishing a quiet sales day from an incomplete data feed.",
      body: [
        "A report shows no orders from one store. Was the store closed, or did its export fail? A total on its own cannot answer that question.",
        "Keep a list of expected inputs for each business day. For every store, record the reporting date, the arrival time and the number of rows. A file containing a valid header and no orders is different from a missing file.",
        "When an expected file is late, identify the affected store and mark the report incomplete. Once the file arrives, rerun the checks before publishing a corrected total."
      ],
      overwrite: true,
    }));
    await check("/api/posts/test-note",200);
    const form=new FormData();
    form.set("jobId",job.id);
    form.set("name","Synthetic test");
    form.set("email","test@example.invalid");
    form.set("resume",new Blob(["Synthetic file"]),"fixture.txt");
    const {id}=await (await check("/api/applications",201,"POST",{},form)).json();
    const resume="/api/applications/"+id+"/resume";
    await check(resume,401);
    assert.equal(await (await check(resume,200,"GET",auth)).text(),"Synthetic file");
    console.log("Regression checks passed");
  } finally {
    if (server.exitCode===null) {server.kill();await once(server,"exit");}
  }
}
await test(false);
await test(true);
