import { useState, useEffect } from "react";
import { useMachineCtx } from "./useMachineCtx";
import { useAndroid } from "../npmlib/index";
function formatNow() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const mi = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd} ${hh}:${mi}:${ss}`;
}

export function RunningTime() {
  const { meta } = useMachineCtx();
  const [currentTime, setCurrentTime] = useState(formatNow());
  const { send } = useAndroid();
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(formatNow());
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  function uu() {
    send("menuClicked");
  }
  return (
    <div
      onClick={uu}
      className="myele"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: meta?.isConnected ? "#ff000048" : "#00ff0041", // yo ulto xa
      }}
    >
      {currentTime}
    </div>
  );
}
