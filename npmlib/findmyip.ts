export function MyIpaddress(req: any) {
    const xfwd = req.headers['x-forwarded-for'];
    if (xfwd) {
        // x-forwarded-for can contain multiple IPs: client, proxy1, proxy2
        return xfwd.split(',')[0].trim();
    }
    return req.headers['x-real-ip'] ||
        req.socket.remoteAddress ||
        'unknown';
}