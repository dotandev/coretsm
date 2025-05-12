import { Multiaddr } from '@multiformats/multiaddr';

export function boolTrue(): boolean {
  return true;
}

export function multiaddrToUrl(multiaddr: Multiaddr, apiPath: string): URL {
  
  let ip: string | undefined;
  let port: number | undefined;
  let scheme = 'http';

  const components = multiaddr.toString().split('/');
  for (let i = 0; i < components.length; i++) {
    if (components[i] === 'ip4' && i + 1 < components.length) {
      ip = components[i + 1];
    } else if (components[i] === 'tcp' && i + 1 < components.length) {
      port = parseInt(components[i + 1], 10);
    } else if (components[i] === 'http') {
      scheme = 'http';
    } else if (components[i] === 'https') {
      scheme = 'https';
    }
  }

  if (!ip) throw new Error('No IP address found in Multiaddr');
  if (!port) throw new Error('No TCP port found in Multiaddr');

  const url = new URL(`${scheme}://${ip}:${port}`);
  url.pathname = apiPath;

  return url;
}