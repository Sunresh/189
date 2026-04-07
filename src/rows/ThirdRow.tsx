import { useMachineCtx } from "../useMachineCtx";
import { btnStyle, titleStyle, valueStyle } from "../../helper/btnStyle";
import { ViewModal, useModal } from "../../npmlib";
import { WorkerList } from "../list/WorkerList";
import { PartList } from "../list/PartList";
import { useEffect, useState } from "react";
import { machincolor } from "../machineColor";
import { WLight } from "../WLight";

function das({ meta, item }: any) {
  const colorMap = new Map();
  machincolor.forEach((color) => {
    if (color.id) {
      colorMap.set(color.id, color);
    }
  });
  const keys = Object.keys(meta);
  const excludedKeys = new Set([
    "p1",
    "p2",
    "p3",
    "p4",
    "in_operation",
    "in_production",
    "error",
    "machine_name",
    "power_on",
    "process_complete",
    "ready_for_operation",
    "counter",
  ]);
  const orderedKeys = keys.sort();
  const filtered = orderedKeys
    .filter((key) => {
      const base = key.substring(0, key.lastIndexOf("_"));
      return key.endsWith(`_${item}`) && !excludedKeys.has(base);
    })
    .map((key) => {
      const base = key.substring(0, key.lastIndexOf("_"));
      const colorInfo = colorMap.get(base);
      return {
        key,
        value: meta[key],
        background: colorInfo?.background || "#f0f0f0",
        textColor: colorInfo?.text || "navy",
        khanji: colorInfo?.khanji || key,
      };
    });
  return filtered;
}
export function ThirdRow() {
  const { t, meta } = useMachineCtx();
  const wmodal = useModal();
  const pmodal = useModal();
  const lmodal = useModal();
  const [allalpha, setAllAlpha] = useState<any>(null);

  useEffect(() => {
    if (meta) {
      const colorMap = new Map();
      machincolor.forEach((color) => {
        if (color.id) {
          colorMap.set(color.id, color);
        }
      });
      const keys = Object.keys(meta);
      const excludedKeys = new Set([
        "morning",
        "dimention_adjustment",
        "in_repair",
        "failure",
        "setup",
        "tool_replacement",
        "material",
        "cleaning",
        "correction",
        "sorting",
        "transpotation",
        "chip",
        "report",
        "transmission",
        "others",
        "TPM",
      ]);
      const orderedKeys = keys.sort();
      const filtered = orderedKeys
        .filter((key) => {
          const base = key.substring(0, key.lastIndexOf("_"));
          return excludedKeys.has(base) && meta[key] === 1;
        })
        .map((key) => {
          const base = key.substring(0, key.lastIndexOf("_"));
          const colorInfo = colorMap.get(base);
          return {
            key,
            value: meta[key],
            background: colorInfo?.background || "#f0f0f0",
            textColor: colorInfo?.text || "navy",
            khanji: colorInfo?.khanji || key,
          };
        });
      setAllAlpha(filtered?.[0]?.background);
    }
  }, [meta]);
  const [wlist, setWlist] = useState<any>([]);
  const handLight = () => {
    const sks = Array.from({ length: 10 }, (_, i) =>
      das({ meta, item: i + 1 }),
    ).flat();
    setWlist(sks);
    lmodal.open();
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "7px",
        backgroundColor: "#f9f9f9",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div className="myele" style={{ ...btnStyle }} onClick={pmodal.open}>
        <div style={{ ...titleStyle }}>{t("part_number")}</div>
        <div style={{ ...valueStyle }}>{meta.parts_name}</div>
      </div>

      <div
        style={{
          ...btnStyle,
          backgroundColor:
            meta.auto_manual === 1 ? "#00ff04" : "rgb(255, 0, 0)",
        }}
      >
        <div style={{ ...titleStyle }}>{t("state")}１</div>
        <div style={{ ...valueStyle }}>{meta.state1}</div>
      </div>

      <div
        onClick={handLight}
        style={{
          ...btnStyle,
          backgroundColor: meta.auto_manual === 1 ? allalpha : "rgb(255, 0, 0)",
        }}
      >
        <div style={{ ...titleStyle }}>{t("state")}２</div>
        <div style={{ ...valueStyle }}>{meta.state2}</div>
      </div>

      <div className="myele" style={{ ...btnStyle }} onClick={wmodal.open}>
        <div style={{ ...titleStyle }}>{t("worker")}</div>
        <div style={{ ...valueStyle }}>{meta.worker_name}</div>
      </div>
      <ViewModal
        isOpen={pmodal.isOpen}
        onClose={pmodal.close}
        title={t("show_device_info")}
        body={<PartList partclicked={pmodal.close} />}
      />
      <ViewModal
        isOpen={wmodal.isOpen}
        onClose={wmodal.close}
        title={t("worker")}
        body={<WorkerList wkrclicked={wmodal.close} />}
      />
      <ViewModal
        isOpen={lmodal.isOpen}
        onClose={lmodal.close}
        title={t("state")}
        body={<WLight alldata={wlist} closemod={lmodal.close} />}
      />
    </div>
  );
}
