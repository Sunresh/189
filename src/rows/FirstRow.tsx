import { btnStyle, valueStyle } from "../../helper/btnStyle";
import { useModal, ViewModal } from "../../npmlib";
import { DivisionList } from "../list/DivisionList";
import { LineList } from "../list/LineList";
import { RunningTime } from "../runningtime";
import { useMachineCtx } from "../useMachineCtx";
import { WorkerList } from "../list/WorkerList";

const FirstRow = () => {
  const { t, meta, sendMd } = useMachineCtx();
  const dmodal = useModal();
  const lmodal = useModal();
  const wmodal = useModal();
  function onoff() {
    if (meta.auto_manual === 1) {
      sendMd(`UPDATE machinehyaku SET 
        auto_manual = 0,
        counter_1 =0,
        counter_2 =0,
        counter_3 =0,
        counter_4 =0,
        counter_5 =0,
        counter_6 =0,
        counter_7 =0,
        counter_8 =0,
        counter_9 =0,
        counter_10 =0
        WHERE id_ = 1;`);
    } else {
      wmodal.open();
    }
  }
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "10px",
        backgroundColor: "#f9f9f9",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div className="myele" style={{ ...btnStyle }} onClick={dmodal.open}>
        <div
          style={{
            ...valueStyle,
            whiteSpace: "normal",
            wordBreak: "break-word",
          }}
        >
          {meta.department}
          {" : "}
          {meta.line_name}
        </div>
      </div>
      <div
        onClick={onoff}
        style={{
          ...btnStyle,
          backgroundColor:
            meta.auto_manual === 1 ? "#00ff04" : "rgb(255, 0, 0)",
        }}
      >
        {meta.auto_manual === 1
          ? t("mass_production_on")
          : t("mass_production_off")}
      </div>
      <RunningTime />

      <ViewModal
        isOpen={dmodal.isOpen}
        onClose={dmodal.close}
        title={t("change_dept")}
        body={
          <DivisionList
            divisionclicked={() => {
              dmodal.close();
              lmodal.open();
            }}
          />
        }
      />
      <ViewModal
        isOpen={lmodal.isOpen}
        onClose={lmodal.close}
        title={t("line_name")}
        body={<LineList lineclicked={lmodal.close} />}
      />
      <ViewModal
        isOpen={wmodal.isOpen}
        onClose={wmodal.close}
        title={t("worker")}
        body={<WorkerList wkrclicked={wmodal.close} />}
      />
    </div>
  );
};
export default FirstRow;
