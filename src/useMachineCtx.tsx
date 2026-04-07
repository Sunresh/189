// context/StatsContext.tsx
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  dbget,
  dbset,
  useWebSocket,
  useSendWS,
  useAllMachine,
} from "../npmlib/index";
import { DEFAULT_STATS } from "./config";
import { useTranslation } from "react-i18next";
interface Notification {
  msg: string;
  color: string;
}
const StatsContext = createContext<any>(null);
export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const langs = [
    { code: "en", label: "English" },
    { code: "ja", label: "日本語" },
    { code: "pt", label: "Português" },
  ];
  const handleCycle = () => {
    // 1. Find where we are now
    const currentIndex = langs.findIndex((l) => l.code === i18n.language);
    // 2. Calculate next index (loops back to 0 at the end)
    const nextIndex = (currentIndex + 1) % langs.length;
    const nextLang = langs[nextIndex];
    // 3. Update both State and DB
    i18n.changeLanguage(nextLang.code);
    dbset("lang", nextLang.code);
  };
  const currentLabel =
    langs.find((l) => l.code === i18n.language)?.label || "Language";
  return (
    <button
      className="myele"
      onClick={handleCycle}
      style={{
        textAlign: "center",
        color: "#3700ff",
        fontSize: "1.2rem",
        fontWeight: "bold",
        cursor: "pointer",
        whiteSpace: "normal",
        wordBreak: "break-word",
      }}
    >
      🌐 {currentLabel}
    </button>
  );
};
export const MachineListCtx = ({ children }: any) => {
  const { t, i18n } = useTranslation();
  const [parentip, setParentIP] = useState<string | null>(null);
  const [meta, setMeta] = useState<any>(DEFAULT_STATS);
  const [clickdata, setClickData] = useState<any>(null);
  const [dlpmw, setDlpmw] = useState<any>(null);
  const [getdivision, setDivisio] = useState<any>(null);
  const [machineno, setMachineNo] = useState<string | null>(null);
  const [getlinename, setLineN] = useState<string | null>(null);
  const [getpart, setPartN] = useState<string | null>(null);
  const [wkrtoggle, setWkttoggle] = useState(false);
  const [cparttitle, setCpartTitle] = useState(null);
  const [cwkrtitle, setCwkrTitle] = useState(null);
  const [cdivisiontitle, setCdivisionTitle] = useState(null);
  const [clinetitle, setClineTitle] = useState(null);
  const [cmachinetitle, setCmachineTitle] = useState(null);
  const [sosekimeic, setSosekimeic] = useState(null);
  const [notification, setNotification] = useState<Notification | null>(null);
  const [uuid, setUuid] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const { allMachine, senddlpmw } = useAllMachine();
  const [optimisticKeys, setOptimisticKeys] = useState<Record<string, number>>(
    {},
  );
  useEffect(() => {
    (async () => {
      const value = await dbget("parentip");
      if (value) setParentIP(value);

      const cmach = await dbget("machine_no");
      if (cmach) setMachineNo(cmach);

      const cdiv = await dbget("current_division");
      if (cdiv) setDivisio(cdiv);

      const culine = await dbget("line_name");
      if (culine) setLineN(culine);
      const cpart = await dbget("part_no");
      if (cpart) setPartN(cpart);

      const savedLang = await dbget("lang");
      if (savedLang) {
        i18n.changeLanguage(savedLang);
      }
      setUuid(sessionStorage.getItem("_tabSessionId"));
      setReady(true);
    })();
  }, []);
  const showNotification = useCallback((msg: string, color = "#333") => {
    setNotification({ msg, color });
    setTimeout(() => setNotification(null), 3000);
  }, []);
  const setDivision = async (newIp: string) => {
    setDivisio(newIp);
    await dbset("current_division", newIp);
  };
  const setPartNo = async (partno: string) => {
    setPartN(partno);
    await dbset("part_no", partno);
  };
  const changeParentIP = async (newIp: string) => {
    setParentIP(newIp);
    await dbset("parentip", newIp);
  };
  const setMachine = async (newMachineNo: string) => {
    setMachineNo(newMachineNo);
    await dbset("machine_no", newMachineNo);
  };
  const setLineName = async (lineName: string) => {
    setLineN(lineName);
    await dbset("line_name", lineName);
  };
  const setOptimisticKey = (key: string, value: number) => {
    setOptimisticKeys((prev) => ({ ...prev, [key]: value }));
  };
  const sendMd = (sql: string, key: string = "default") => {
    allMachine(sql, key);
  };
  const sendDlpmw = (sql: string, key: string = "default") => {
    senddlpmw(sql, key);
  };
  const clearOptimisticKey = (key: string) => {
    setOptimisticKeys((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };
  return (
    <StatsContext.Provider
      value={{
        t,
        ready,
        meta,
        getlinename,
        getpart,
        setPartNo,
        setLineName,
        dlpmw,
        setDlpmw,
        sendDlpmw,
        sendMd,
        getdivision,
        setDivision,
        setMeta,
        clickdata,
        setClickData,
        parentip,
        changeParentIP,
        machineno,
        setMachine,
        optimisticKeys,
        setOptimisticKey,
        clearOptimisticKey,
        cparttitle,
        setCpartTitle,
        cwkrtitle,
        setCwkrTitle,
        cdivisiontitle,
        setCdivisionTitle,
        clinetitle,
        setClineTitle,
        cmachinetitle,
        setCmachineTitle,
        sosekimeic,
        setSosekimeic,
        wkrtoggle,
        setWkttoggle,
        showNotification,
        uuid,
      }}
    >
      {children}
      {notification && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            padding: "12px 24px",
            borderRadius: "4px",
            backgroundColor: notification.color,
            color: "white",
            boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
            zIndex: 9999,
          }}
        >
          {notification.msg}
        </div>
      )}
    </StatsContext.Provider>
  );
};
export const useMachineCtx = () => {
  const context = useContext(StatsContext);
  if (context === null) {
    throw new Error(
      "useMachineCtx must be used within a MachineListCtx provider",
    );
  }
  return context;
};
