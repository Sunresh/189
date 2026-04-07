import FirstRow from "./rows/FirstRow";
import { FourthRow } from "./rows/FourthRow";
import { FifthRow } from "./rows/FifthRow";
import { MachineListCtx, useMachineCtx } from "./useMachineCtx";
import { useWebSocket, useWSListener } from "../npmlib";
import { Provider } from "react-redux";
import { WS_URL } from "./config";
import { SecondRow } from "./rows/SecondRow";
import { ThirdRow } from "./rows/ThirdRow";
import { SixthRow } from "./rows/SixthRow";
import { SeventhRow } from "./rows/SeventhRow";
import { store } from "./store";
import { MachineBulk } from "./useMachineBulk";
import { MLightCTX } from "./useManualLight";
const SubApp = () => {
  const { setMeta, setClickData, setDlpmw } = useMachineCtx();
  useWebSocket(`${WS_URL}reactjs`);
  useWSListener(`${WS_URL}reactjs`, (data) => {
    setClickData(data);
  });
  useWebSocket(`${WS_URL}ws/machinedb/dlpmw`);
  useWSListener(`${WS_URL}ws/machinedb/dlpmw`, (data) => {
    setDlpmw(data);
  });
  useWebSocket(`${WS_URL}tenmachine`);
  useWSListener(`${WS_URL}tenmachine`, (data) => {
    setMeta(data?.[0]);
  });
  return (
    <div
      style={{
        display: "grid",
        gridTemplateRows: "7vh 7vh 7vh 46vh 10vh 10vh 7vh",
        gridTemplateColumns: "1fr",
        gap: "5px",
        fontFamily: "Arial, sans-serif",
        whiteSpace: "nowrap",
        overflow: "hidden",
      }}
    >
      <FirstRow />
      <SecondRow />
      <MLightCTX>
        <ThirdRow />
        <MachineBulk>
          <FourthRow />
        </MachineBulk>
      </MLightCTX>
      <FifthRow />
      <SixthRow />
      <SeventhRow />
    </div>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <MachineListCtx>
        <SubApp />
      </MachineListCtx>
    </Provider>
  );
};

export default App;
