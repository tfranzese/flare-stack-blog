import { readFileSync, writeFileSync, existsSync } from "node:fs";
const env=process.env;
if (!env.HACSEC_BUILD_DOMAIN) {
  if (!existsSync("wrangler.jsonc")) {
    console.log("No HACSEC build configuration supplied; using existing Vite defaults.");
  }
} else {
  const required=(key:string)=>{const value=env[key]?.trim();if(!value)throw Error("Missing build variable "+key);return value;};
  const domain=required("HACSEC_BUILD_DOMAIN");
  if(domain!=="news.hacsec.com")throw Error("Unexpected HACSEC domain");
  const config=JSON.parse(readFileSync("wrangler.example.jsonc","utf8"));
  const id=(key:string)=>{const value=required(key);if(!/^[a-f0-9-]{32,36}$/i.test(value))throw Error("Invalid resource identifier "+key);return value;};
  config.name="hacsec-news";
  config.workers_dev=false;
  config.preview_urls=false;
  config.keep_vars=true;
  config.routes=[{pattern:domain,custom_domain:true}];
  for(const d of config.d1_databases){if(d.binding==="DB")d.database_id=id("HACSEC_BUILD_D1");}
  for(const k of config.kv_namespaces){if(k.binding==="KV")k.id=id("HACSEC_BUILD_KV");if(k.binding==="OAUTH_KV")k.id=id("HACSEC_BUILD_OAUTH_KV");}
  if(config.kv_namespaces[0].id===config.kv_namespaces[1].id)throw Error("OAuth and content KV must differ");
  for(const r of config.r2_buckets){if(r.binding==="R2")r.bucket_name=required("HACSEC_BUILD_R2");}
  writeFileSync("wrangler.jsonc",JSON.stringify(config,null,2)+"\n");
  console.log("Prepared HACSEC Worker configuration with distinct KV namespaces and disabled public previews.");
}
