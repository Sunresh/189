import { useEffect, useState } from "react";
import { useModal, ViewModal } from "../../npmlib";
import { ListLight } from "../ListLight";
import { useMachineCtx } from "../useMachineCtx";
import { machincolor } from "../machineColor";
import { MachineList } from "../list/MachineList";
import { useGlobal } from "../storeActions";
import { useMCtx } from "../useMachineBulk";
import { machine } from "../config";
import { listItemCss } from "../../helper/btnStyle";
import { useMLtCtx } from "../useManualLight";

const bag = `repeating-linear-gradient(145deg, transparent, transparent 3px, rgb(193,192,192) 3px, rgb(141,140,140) 4px),
            repeating-linear-gradient(-145deg, transparent, transparent 3px, rgb(102,103,100) 3px, rgb(142,139,139) 4px),
            repeating-linear-gradient(-45deg, transparent, transparent 3px, rgb(62,63,61) 3px, rgb(100,99,99) 4px),
            linear-gradient(145deg, #222, #333)`;
export function FourthRow() {
  const { t, meta, sendMd } = useMachineCtx();
  const { onchildtd, resetSelection, setField, openMod, closeMod } =
    useMLtCtx();
  const mtitle = useGlobal("machine_items");
  const mlight = useGlobal("mlight");
  const rmodal = useModal();
  const mmodal = useModal();
  const [selectedmach, setSelectedmach] = useState(null);
  const { bulkSelect10, selected } = useMCtx();

  useEffect(() => {
    if (openMod) {
      rmodal.open();
      setField("openMod", false);
    }
    if (closeMod) {
      rmodal.close();
      setField("closeMod", false);
    }
  }, [openMod, closeMod]);

  function opencha(e: any) {
    onchildtd(e.currentTarget.dataset.index);
    resetSelection();
    rmodal.open();
  }

  const mecolor = (key: string) => {
    const found = machincolor.find((color) => color.id === key);
    return found?.background || "transparent";
  };

  function machineclk(index: any) {
    mmodal.open();
    setSelectedmach(index);
  }
  function bulkedSel() {
    const dk = selected
      ?.map(
        (v: any, index: number) =>
          `machine_name_${index + 1}='${v.machine_no}'`,
      )
      .join(", ");
    sendMd(`UPDATE machinehyaku SET ${dk} WHERE id_=1;`);
    mmodal.close();
  }
  const machineTitle = (
    <span>
      {t("machine")}({mtitle ?? ""})
      <button
        style={{ ...listItemCss, marginLeft: "10px", color: "blue" }}
        onClick={bulkSelect10}
      >
        {t("bulk_select")}
      </button>
      <button
        style={{ ...listItemCss, marginLeft: "10px", color: "red" }}
        onClick={bulkedSel}
      >
        {t("save")}
      </button>
    </span>
  );
const mtitlelight = (
  <span>{t("state")}  {t("machine")} {mlight ?? ""} </span>
);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr",
        gridTemplateRows: "repeat(2, 1fr)",
        gap: "10px",
        backgroundColor: "#f9f9f9",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {[0, 1].map((l) => (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gridTemplateRows: "1fr",
            gap: "10px",
            backgroundColor: "#f9f9f9",
            fontFamily: "Arial, sans-serif",
          }}
          key={l}
        >
          {[0, 1, 2, 3, 4].map((k) => {
            const machineIndex = k + 1 + l * 5;
            return (
              <div
                className={
                  meta[`counter_${machineIndex}`] > 0 ? "flow-border" : ""
                }
                id={`machine-area_${machineIndex}`}
                key={machineIndex}
              >
                <table
                  id={`table_machine_${machineIndex}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    borderCollapse: "collapse",
                    background: "white",
                  }}
                >
                  <thead>
                    <tr id={`machis_title_${machineIndex}`}>
                      <th
                        colSpan={10}
                        className={
                          meta[`counter_${machineIndex}`] > 0 ? "mtitle" : ""
                        }
                        style={{ background: "#9999993a", cursor: "pointer" }}
                        onClick={() => machineclk(machineIndex)}
                      >
                        <div className="table-box-header">
                          <span style={{ borderRight: "1px solid #444" }}>
                            {t("machine")} {machineIndex}
                          </span>
                          <span> {meta[`machine_name_${machineIndex}`]}</span>
                        </div>
                        <div className="table-box-content">
                          {meta[`counter_${machineIndex}`]}
                        </div>
                      </th>
                    </tr>
                  </thead>

                  <tbody id={`machine_body_${machineIndex}`}>
                    {[0, 1].map((row) => (
                      <tr key={row}>
                        {Array.from({ length: 10 }).map((_, cell) => {
                          const q = cell + row * 10;
                          const value = machine[q];
                          return (
                            <th
                              onClick={opencha}
                              key={cell}
                              id={
                                value ? `${value}_${machineIndex}` : undefined
                              }
                              data-index={machineIndex}
                              style={{
                                boxSizing: "border-box",
                                border: "1px solid #333",
                                width: "10%",
                                height: "5vh",
                                textAlign: "center",
                                cursor: value ? "pointer" : "default",
                                background:
                                  meta?.[`${value}_${machineIndex}`] === 1
                                    ? mecolor(value)
                                    : bag,
                              }}
                            ></th>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })}
        </div>
      ))}
      <ViewModal
        isOpen={rmodal.isOpen}
        onClose={rmodal.close}
        title={mtitlelight}
        body={<ListLight />}
      />

      <ViewModal
        isOpen={mmodal.isOpen}
        onClose={mmodal.close}
        title={machineTitle}
        body={
          <MachineList mindex={selectedmach} machineclicked={mmodal.close} />
        }
      />
    </div>
  );
}
