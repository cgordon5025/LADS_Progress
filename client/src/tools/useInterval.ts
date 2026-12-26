import { useEffect, useRef } from "react";

type CallbackFunction = () => void;
export default function useInterval(callback: CallbackFunction, ms: number) {
    const cachedCallback = useRef<React.RefCallback<CallbackFunction> | null>(null);

    useEffect(() => {
        cachedCallback.current = callback
    });

    useEffect(() => {
        function tick() {
            cachedCallback?.current?.(null);
        }

        var internval = setInterval(tick, ms);
        return () => clearInterval(internval);
    }, [ms]);
}