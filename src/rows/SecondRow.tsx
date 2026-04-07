import { useMachineCtx } from "../useMachineCtx";
import { btnStyle, titleStyle, valueStyle } from "../../helper/btnStyle";
import { useEffect, useState } from "react";
export function SecondRow() {
  const { t, meta } = useMachineCtx();
  const safeNum = (v: any) => Number(v) || 0;
  const [highestc, setHighestC] = useState<any>(null);
  const [fcontr, setFcountr] = useState(null);
  const epq = safeNum(meta?.EPQ);
  const apq = safeNum(fcontr);

  const prog = epq > 0 && apq > 0 ? Number(((apq * 100) / epq).toFixed(2)) : 0;
  useEffect(() => {
    setHighestC(getHighestCounter());
    setFcountr(highestc);
  }, [meta]);
  function getHighestCounter() {
    // const counters = [];
    // for (let i = 1; i <= 10; i++) {
    //   const key = `counter_${i}`;
    //   const value = Number(meta?.[key]) || 0;
    //   counters.push({ key, value });
    // }
    // return the object with the highest value
    // return counters.reduce((max, item) =>
    //   item.value > max.value ? item : max,
    // );
    // console.log(meta?.counter_2)
    return meta?.counter_2 || 0;
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(5, 1fr)",
        gap: "10px",
        backgroundColor: "#f9f9f9",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ ...btnStyle, display: "none" }}>
        <div style={{ ...titleStyle }}>目標CT</div>
        <div style={{ ...valueStyle }}>{meta.cycletime} 秒</div>
      </div>

      <div style={{ ...btnStyle, display: "none" }}>
        <div style={{ ...titleStyle }}>実績CT</div>
        <div style={{ ...valueStyle }}>{meta.spend_time} 秒</div>
      </div>

      <div className="myele" style={{ ...btnStyle }}>
        <div style={{ ...titleStyle }}>{t("progress")}</div>
        <div style={{ ...valueStyle }}>{prog} %</div>
      </div>

      <div className="myele" style={{ ...btnStyle }}>
        <div style={{ ...titleStyle }}>{t("planned_qty")}</div>
        <div style={{ ...valueStyle }}>{meta.EPQ} 個 </div>
      </div>

      <div className="myele" style={{ ...btnStyle }}>
        <div style={{ ...titleStyle }}>{t("actual_qty")}</div>
        <div style={{ ...valueStyle }}>{highestc} 個</div>
      </div>

      <div className="myele" style={{ ...btnStyle }}>
        <div style={{ ...titleStyle }}>{t("defect_count")}</div>
        <div style={{ ...valueStyle }}>{meta.defective_product} 個</div>
      </div>

      <div className="myele" style={{ ...btnStyle }}>
        <div style={{ ...titleStyle }}>{t("material_defect_count")}</div>
        <div style={{ ...valueStyle }}>
          {meta.material_defective_product} 個{" "}
        </div>
      </div>
    </div>
  );
}
