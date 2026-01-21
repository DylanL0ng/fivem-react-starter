import { useEffect, useRef } from "react";

interface NuiMessageData<T = any> {
    action: string;
    data: T;
}

/**
 * A simple wrapper around fetch to send data to the Lua client.
 * @param eventName The name of the event to trigger in Lua.
 * @param data The data to send.
 */
export async function fetchNui<T = any>(eventName: string, data?: any): Promise<T> {
    const options = {
        method: "post",
        headers: {
            "Content-Type": "application/json; charset=UTF-8",
        },
        body: JSON.stringify(data || {}),
    };

    const resourceName = (window as any).GetParentResourceName ? (window as any).GetParentResourceName() : "nui-res-name";

    const resp = await fetch(`https://${resourceName}/${eventName}`, options);

    const respData = await resp.json();

    return respData;
}

/**
 * A hook to listen for messages sent from the Lua client.
 * @param action The specific action to listen for.
 * @param handler The function to call when the action is received.
 */
export const useNuiEvent = <T = any>(action: string, handler: (data: T) => void) => {
    const savedHandler = useRef<(data: T) => void>(() => { });

    useEffect(() => {
        savedHandler.current = handler;
    }, [handler]);

    useEffect(() => {
        const eventListener = (event: MessageEvent<NuiMessageData<T>>) => {
            const { action: eventAction, data } = event.data;

            if (savedHandler.current && eventAction === action) {
                savedHandler.current(data);
            }
        };

        window.addEventListener("message", eventListener);
        return () => window.removeEventListener("message", eventListener);
    }, [action]);
};
