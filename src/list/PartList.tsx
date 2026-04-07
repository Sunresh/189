import { useEffect, useState } from "react";
import { useMachineCtx } from "../useMachineCtx";
import { btnStyle, listItemCss } from "../../helper/btnStyle";
import { SearchInput, SearchOutput, useCustomKB } from "../useCustomKB";

export function PartList({ partclicked }: { partclicked: () => void }) {
  const { sendDlpmw, dlpmw, meta, sendMd } = useMachineCtx();
  const [wor, setWor] = useState([]);
  const {
    handleInputChange,
    handleInputFocus,
    search,
    showKeyboard,
    isComposing,
    setShowKeyboard,
    setIsComposing,
    setSearch,
  } = useCustomKB();
  useEffect(() => {
    const fullDivision = meta?.department;
    const matc = fullDivision
      .replace(/０/g, "0")
      .replace(/１/g, "1")
      .replace(/２/g, "2")
      .replace(/３/g, "3")
      .replace(/４/g, "4")
      .replace(/５/g, "5")
      .replace(/６/g, "6")
      .replace(/７/g, "7")
      .replace(/８/g, "8")
      .replace(/９/g, "9");

    const line = meta?.line_name;
    sendDlpmw(
      `SELECT 
        c.SETUBICODE, 
        c.JISYAHINBAN as parts_no, 
        c.CT,
        s.SOSIKIMEI_A,
        s.SOSIKIMEI_B,
        s.SOSIKIMEI_C
        FROM ct c
        INNER JOIN sosiki s
        ON
        c.SETUBICODE = s.SETUBICODE
        WHERE s.SOSIKIMEI_B = '${matc}' AND s.SOSIKIMEI_A = '${line}'
        `,
      "partlist",
    );
  }, []);

  useEffect(() => {
    if (dlpmw?.key === "partlist") {
      if (dlpmw.payload.length > 0) {
        const da = dlpmw.payload.map((v: any, index: number) => {
          return (
            <div
              style={{ ...listItemCss }}
              key={index}
              onClick={onworkerclicked}
              data-ct={v.CT}
            >
              {v.parts_no}
            </div>
          );
        });
        setWor(dlpmw.payload);
      }
    }
  }, [dlpmw]);
  const onworkerclicked = (item: any) => {
    const sql = `UPDATE machinehyaku SET 
    parts_name='${item.parts_no}' ,
    cycletime='${item.CT}',
    EPQ=0,APQ=0
    WHERE id_ = 1;`;
    sendMd(sql);
    partclicked();
  };
  return (
    <div>
      <div
        style={{
          overflowY: "auto",
        }}
      >
        <SearchInput
          placeholder={"Search ..."}
          handleInputFocus={handleInputFocus}
          search={search}
          isComposing={isComposing}
          setIsComposing={setIsComposing}
          setSearch={setSearch}
          toggle={console.log("nothing")}
          handleInputChange={handleInputChange}
          showKeyboard={showKeyboard}
          setShowKeyboard={setShowKeyboard}
        />
        <SearchOutput
          array={wor}
          search={search}
          sort={"parts_no"}
          filter={["SOSIKIMEI_B","parts_no","SOSIKIMEI_A","SOSIKIMEI_C"]}
          onclick={onworkerclicked}
        />
      </div>
    </div>
  );
}
