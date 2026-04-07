import { btnStyle } from "../../helper/btnStyle";
import { LanguageSwitcher, useMachineCtx } from "../useMachineCtx";

export function SeventhRow() {
  const { t, meta, sendMd } = useMachineCtx();
  function setCount(key: any) {
    switch (key) {
      case "dincrease":
        sendMd(
          `UPDATE machinehyaku SET defective_product = defective_product+1 WHERE id_ = 1;`,
        );
        break;
      case "ddecrease":
        sendMd(
          `UPDATE machinehyaku SET defective_product = GREATEST(defective_product -1,0) WHERE id_ = 1;`,
        );
        break;
      case "mdincrease":
        sendMd(
          `UPDATE machinehyaku SET material_defective_product = material_defective_product+1 WHERE id_ = 1;`,
        );
        break;
      case "mddecrease":
        sendMd(
          `UPDATE machinehyaku SET material_defective_product = GREATEST(material_defective_product -1,0) WHERE id_ = 1;`,
        );
        break;
      default:
        console.log(key);
    }
  }
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(5, 1fr)",
        gridTemplateRows: "1fr",
        gap: "10px",
        backgroundColor: "#f9f9f9",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <LanguageSwitcher />
      <div className="myele" onClick={() => setCount("dincrease")} style={{ ...btnStyle }}>
        {t("mgdft")}＋
      </div>
      <div className="myele" onClick={() => setCount("ddecrease")} style={{ ...btnStyle }}>
        {t("mgdft")}―
      </div>
      <div className="myele" onClick={() => setCount("mdincrease")} style={{ ...btnStyle }}>
        {t("mldft")}＋
      </div>
      <div className="myele" onClick={() => setCount("mddecrease")} style={{ ...btnStyle }}>
        {t("mldft")}―
      </div>
    </div>
  );
}
