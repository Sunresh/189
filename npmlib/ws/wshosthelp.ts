import { config } from "../config";
import { tabSessionId } from "./tabuuid";

// export async function buildWsUrl(path: string): Promise<string> {
//     try {
//         const fhost = config.wsUrl;
//         const query = new URLSearchParams({ sid: tabSessionId });
//         return `${fhost}${path}?${query}`;
//     } catch (eee) {
//         console.log("Error on selection path", eee);
//         return `${config.wsUrl}${path}?sid=fallback`;
//     }
// }

export async function buildWsUrl(path: string): Promise<string> {
    try {
        return path;
    } catch (eee) {
        console.log("Error on selection path", eee);
        return path;
    }
}