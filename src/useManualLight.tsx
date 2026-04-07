import { createContext, useContext, useEffect, useState } from "react";
import { useMachineCtx } from "./useMachineCtx";
import { machincolor } from "./machineColor";

const MLtCtx = createContext<any>(null);
export const MLightCTX = ({ children }: any) => {
  const { meta, sendMd } = useMachineCtx();
  const [allalpha, setAllAlpha] = useState<any[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set());
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [item, setCurrID] = useState(null);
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
      setAllAlpha(filtered);
    }
  }, [meta,item]);
  useEffect(() => {
    // When switching to a new machine, clear previous selections
    setSelectedKeys(new Set());
    setIsAllSelected(false);
  }, [item]);

  // Toggle single item selection
  const toggleSelection = (key: string) => {
    setSelectedKeys((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(key)) {
        newSet.delete(key);
      } else {
        newSet.add(key);
      }
      return newSet;
    });
  };
  // Select all / Deselect all
  const toggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedKeys(new Set());
      setIsAllSelected(false);
    } else {
      const allKeys = allalpha.map((item) => item.key);
      setSelectedKeys(new Set(allKeys));
      setIsAllSelected(true);
    }
  };
  // Select specific group (e.g., all with certain value)
  const selectByValue = (value: any) => {
    const keysToSelect = allalpha
      .filter((item) => item.value === value)
      .map((item) => item.key);
    setSelectedKeys(new Set(keysToSelect));
    setIsAllSelected(false);
  };
  // Get selected items data
  const getSelectedData = () => {
    return allalpha.filter((item) => selectedKeys.has(item.key));
  };
  function confirmSelection(selected: any[]) {
    const sel = selected.map((v: any) => v.key); // ["colA", "colB"]
    const selv = selected.map((v: any) => (v.value === 1 ? 0 : 1)); // ["valueA", "valueB"]
    const setClause = sel.map((key, i) => `${key} = ${selv[i]}`).join(", ");
    const sql = `UPDATE machinehyaku SET ${setClause} WHERE id_ = 1;`;
    sendMd(sql);
    resetSelection();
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
    setCurrID(key);
  };
  const resetSelection = () => {
  setSelectedKeys(new Set());
  setIsAllSelected(false);
};

  return (
    <MLtCtx.Provider
      value={{
        toggleSelectAll,
        handleBatchAction,
        selectByValue,
        toggleSelection,
        selectedKeys,
        isAllSelected,
        allalpha,
        onchildtd,
        confirmSelection,
        resetSelection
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
