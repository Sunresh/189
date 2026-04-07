import { useEffect, useState } from "react";
import { useMachineCtx } from "../useMachineCtx";
import { SearchInput, SearchOutput, useCustomKB } from "../useCustomKB";

export function WorkerList({ wkrclicked }: { wkrclicked: () => void }) {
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

  const { sendDlpmw, dlpmw, meta, sendMd } = useMachineCtx();
  const [raww, setRaww] = useState([]);

  useEffect(() => {
    const fullDivision = meta?.department;
    const matc = fullDivision
      .replace(/0/g, "０")
      .replace(/1/g, "１")
      .replace(/2/g, "２")
      .replace(/3/g, "３")
      .replace(/4/g, "４")
      .replace(/5/g, "５")
      .replace(/6/g, "６")
      .replace(/7/g, "７")
      .replace(/8/g, "８")
      .replace(/9/g, "９");
    sendDlpmw(
      `SELECT * FROM workerlist WHERE department = '${matc}';`,
      "workerlist",
    );
  }, []);

  useEffect(() => {
    if (dlpmw?.key === "workerlist") {
      if (dlpmw.payload.length > 0) {
        setRaww(dlpmw.payload);
      }
    }
  }, [dlpmw]);
  const onworkerclicked = (item: any) => {
    const sql = `UPDATE machinehyaku SET 
    worker_name='${item.worker_name}',
    auto_manual=1
    WHERE id_ = 1;`;
    sendMd(sql);
    wkrclicked();
  };
  function allworker() {
    sendDlpmw(`SELECT * FROM workerlist`, "workerlist");
  }
  return (
    <div>
      <div
        style={{
          overflowY: "auto",
        }}
      >
        <SearchInput
          placeholder={"Search 作業者..."}
          handleInputFocus={handleInputFocus}
          search={search}
          isComposing={isComposing}
          setIsComposing={setIsComposing}
          setSearch={setSearch}
          toggle={allworker}
          handleInputChange={handleInputChange}
          showKeyboard={showKeyboard}
          setShowKeyboard={setShowKeyboard}
        />
        <SearchOutput
          array={raww}
          search={search}
          sort={"worker_name"}
          filter={["employee_number", "worker_name", "furigana"]}
          onclick={onworkerclicked}
        />
      </div>
    </div>
  );
}
