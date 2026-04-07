import { useEffect, useState } from "react";
import { useMachineCtx } from "../useMachineCtx";
import { SearchInput, SearchOutput, useCustomKB } from "../useCustomKB";

export function LineList({ lineclicked }: { lineclicked: () => void }) {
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
    const matc = meta?.department;
    sendDlpmw(
      `SELECT DISTINCT SOSIKIMEI_A FROM sosiki WHERE SOSIKIMEI_B = '${matc}';`,
      "linelist",
    );
  }, []);

  useEffect(() => {
    if (dlpmw?.key === "linelist") {
      if (dlpmw.payload.length > 0) {
        setWor(dlpmw.payload);
      }
    }
  }, [dlpmw]);
  const onworkerclicked = (item: any) => {
    const sql = `UPDATE machinehyaku SET line_name='${item.SOSIKIMEI_A}' WHERE id_ = 1;`;
    sendMd(sql);
    lineclicked();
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
          sort={"SOSIKIMEI_A"}
          filter={["SOSIKIMEI_A"]}
          onclick={onworkerclicked}
        />
      </div>
    </div>
  );
}
