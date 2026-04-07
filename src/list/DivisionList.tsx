import { useEffect, useState } from "react";
import { useMachineCtx } from "../useMachineCtx";
import { SearchInput, SearchOutput, useCustomKB } from "../useCustomKB";

export function DivisionList({
  divisionclicked,
}: {
  divisionclicked: () => void;
}) {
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
    sendDlpmw(`SELECT DISTINCT SOSIKIMEI_B FROM sosiki;`, "divisionlist");
  }, []);

  useEffect(() => {
    console.log(dlpmw);
    if (dlpmw?.key === "divisionlist") {
      if (dlpmw.payload.length > 0) {
        setWor(dlpmw.payload);
      }
    }
  }, [dlpmw]);
  const onworkerclicked = (item: any) => {
    const sql = `UPDATE machinehyaku SET department='${item.SOSIKIMEI_B}' WHERE id_ = 1;`;
    sendMd(sql);
    divisionclicked();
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
          sort={"SOSIKIMEI_B"}
          filter={["SOSIKIMEI_B"]}
          onclick={onworkerclicked}
        />
      </div>
    </div>
  );
}
