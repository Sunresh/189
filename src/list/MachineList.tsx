import { useEffect, useState } from "react";
import { useMachineCtx } from "../useMachineCtx";
import { SearchInput, SearchOutput, SearchOutputM, useCustomKB } from "../useCustomKB";

export function MachineList({
  mindex,
  machineclicked,
}: {
  mindex: any;
  machineclicked: () => void;
}) {
  const { sendDlpmw, dlpmw, meta, sendMd } = useMachineCtx();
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

  const onworkerclicked = (item: any) => {
    const sql = `UPDATE machinehyaku m
    JOIN serialport s 
    ON 
    s.sname = '${item.machine_no}'
    SET 
    m.machine_name_${mindex}='${item.machine_no}',
    m.serialport_${mindex}= s.sport,
    m.counter_${mindex}=0
    WHERE m.id_ = 1;`;
    sendMd(sql);
    machineclicked();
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
          handleInputChange={handleInputChange}
          showKeyboard={showKeyboard}
          setShowKeyboard={setShowKeyboard}
        />
        <SearchOutputM
          search={search}
        />
      </div>
    </div>
  );
}
