import { execSync } from "child_process";
import dns from "dns";

function getProxy(): string | undefined {
  if (process.env.https_proxy) {
    return process.env.https_proxy;
  }

  try {
    const httpsProxy = execSync("npm config get https-proxy").toString().trim();
    return httpsProxy !== "null" ? httpsProxy : undefined;
  } catch {
    return;
  }
}

export function getOnline(): Promise<boolean> {
  return new Promise(resolve => {
    dns.lookup("registry.yarnpkg.com", registryErr => {
      if (!registryErr) {
        return resolve(true);
      }

      const proxy = getProxy();
      if (!proxy) {
        return resolve(false);
      }

      let hostname: string | undefined;
      try {
        hostname = new URL(proxy).hostname;
      } catch {
        hostname = undefined;
      }
      if (!hostname) {
        return resolve(false);
      }

      dns.lookup(hostname, proxyErr => {
        resolve(proxyErr == null);
      });
    });
  });
}
