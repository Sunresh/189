import { WS_URL } from "../src/config";
import { useSendWS } from "./ws/sendWS";

export function useAllMachine() {
    const sendWS = useSendWS();
    const makeSender = (path: string) => {
        return (sql: string, key: string) => {
            try {
                sendWS(`${WS_URL}${path}`, { sql, key });
            } catch (error) {
                console.error(`Error in ${path}:`, error);
            }
        };
    };
    return {
        allMachine: makeSender("reactjs"),
        senddlpmw: makeSender("ws/machinedb/dlpmw"),
    };
}
