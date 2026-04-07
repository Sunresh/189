import { useEffect } from "react";
import { useMachineCtx } from "./useMachineCtx";

export function WLight({alldata}:any) {
  const { t } = useMachineCtx();
  useEffect(()=>{
    const ds = alldata.filter((v:any)=>v.value===1);
  },[alldata]);
  console.log(alldata);
  return (
    <div>
      
    </div>
  );
}
