import { createContext, useContext, useEffect, useState } from "react";
import { useMachineCtx } from "./useMachineCtx";
import { machincolor } from "./machineColor";
import { setGlobal } from "./storeActions";

const MLtCtx = createContext<any>(null);
export const MLightCTX = ({ children }: any) => {
  const { meta, sendMd } = useMachineCtx();
  const [state, setState] = useState<any>({
    allalpha: [],
    selectedKeys: new Set<string>(),
    isAllSelected: false,
    item: null,
    openMod: false,
    closeMod: false,
  });
  const setField = (key: string, value: any) => {
    setState((prev: any) => ({ ...prev, [key]: value }));
  };
  const getField = (key: string) => state[key];
  const allalpha = state.allalpha;
  const selectedKeys = state.selectedKeys;
  const isAllSelected = state.isAllSelected;
  const item = state.item;

  useEffect(() => {
    if (meta && item !== null) {
      const colorMap = new Map();
      machincolor.forEach((color) => {
        if (color.id) {
          colorMap.set(color.id, color);
        }
      });
      const keys = Object.keys(meta);
      const excludedKeys = new Set([
        "p1",
        "p2",
        "p3",
        "p4",
        "in_operation",
        "in_production",
        "error",
        "machine_name",
        "power_on",
        "process_complete",
        "ready_for_operation",
        "counter",
      ]);
      const orderedKeys = keys.sort();
      const filtered = orderedKeys
        .filter((key) => {
          const base = key.substring(0, key.lastIndexOf("_"));
          return key.endsWith(`_${item}`) && !excludedKeys.has(base);
        })
        .map((key) => {
          const base = key.substring(0, key.lastIndexOf("_"));
          const colorInfo = colorMap.get(base);
          return {
            key,
            value: meta[key],
            background: colorInfo?.background || "#f0f0f0",
            textColor: colorInfo?.text || "navy",
            khanji: colorInfo?.khanji || key,
          };
        });
      setField("allalpha", filtered);
    }
  }, [meta, item]);
  useEffect(() => {
    // When switching to a new machine, clear previous selections
    setField("selectedKeys", new Set());
    setField("isAllSelected", false);
    setGlobal("mlight", item);
  }, [item]);
  // Toggle single item selection
  const toggleSelection = (key: string) => {
    setField(
      "selectedKeys",
      ((prev) => {
        const newSet = new Set(prev);
        newSet.has(key) ? newSet.delete(key) : newSet.add(key);
        return newSet;
      })(state.selectedKeys),
    );
  };

  // Select all / Deselect all
  const toggleSelectAll = () => {
    if (isAllSelected) {
      setField("selectedKeys", new Set());
      setField("isAllSelected", false);
    } else {
      const allKeys = allalpha.map((item: any) => item.key);
      setField("selectedKeys", new Set(allKeys));
      setField("isAllSelected", true);
    }
  };
  // Select specific group (e.g., all with certain value)
  const selectByValue = (value: any) => {
    const keysToSelect = allalpha
      .filter((item: any) => item.value === value)
      .map((item: any) => item.key);
    setField("selectedKeys", new Set(keysToSelect));

    setField("isAllSelected", false);
  };
  // Get selected items data
  const getSelectedData = () => {
    return allalpha.filter((item: any) => selectedKeys.has(item.key));
  };
  function confirmSelection(selected: any[]) {
    const sel = selected.map((v: any) => v.key); // ["colA", "colB"]
    const selv = selected.map((v: any) => (v.value === 1 ? 0 : 1)); // ["valueA", "valueB"]
    const setClause = sel.map((key, i) => `${key} = ${selv[i]}`).join(", ");
    const sql = `UPDATE machinehyaku SET ${setClause} WHERE id_ = 1;`;
    sendMd(sql);
    resetSelection();
    setField("closeMod", true);
  }
  // Handle batch action on selected items
  const handleBatchAction = () => {
    const selectedData = getSelectedData();
    console.log("Selected items:", selectedData);
    if (confirmSelection) {
      confirmSelection(selectedData);
    }
  };
  const onchildtd = (key: any) => {
    setField("item", key);
  };
  const resetSelection = () => {
    setField("selectedKeys", new Set());
    setField("isAllSelected", false);
  };
  return (
    <MLtCtx.Provider
      value={{
        ...state,
        toggleSelectAll,
        handleBatchAction,
        selectByValue,
        toggleSelection,
        selectedKeys,
        isAllSelected,
        allalpha,
        onchildtd,
        confirmSelection,
        resetSelection,
        setField,
        getField,
      }}
    >
      {children}
    </MLtCtx.Provider>
  );
};
export const useMLtCtx = () => {
  const context = useContext(MLtCtx);
  if (context === null) {
    throw new Error(
      "useMachineCtx must be used within a MachineListCtx provider",
    );
  }
  return context;
};
