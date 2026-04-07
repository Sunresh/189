import { createContext, useContext, useEffect, useState } from "react";
import { setGlobal } from "./storeActions";
import { useMachineCtx } from "./useMachineCtx";

import { useSortable } from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

const MacContext = createContext<any>(null);
export const getMachineNames = (stats: any): any[] => {
  return Array.from({ length: 10 }, (_, i) => {
    const name = stats[`machine_name_${i + 1}`];
    return name && name !== "NULL" ? { machine_no: name } : null;
  }).filter(Boolean); // Removes the null/empty entries
};

export const MachineBulk = ({ children }: any) => {
  const { sendDlpmw, dlpmw, meta } = useMachineCtx();
  const [array, setWor] = useState<any[]>([]);
  const [search, setSearch] = useState<string>("");
  const [selected, setSelected] = useState<any[]>([]);
  const [defaultselected, setDefaultSelected] = useState<any[]>([]);
  const searchTerm = search.toLowerCase();
  const sort = "machine_no";
  const filter = ["machine_no"];
  useEffect(() => {
    if (!meta?.department || !meta?.line_name) return; // wait until ready
    sendDlpmw(
      `SELECT 
      SETUBICODE as machine_no
     FROM sosiki
     WHERE 
      SOSIKIMEI_B = '${meta.department}'
      AND SOSIKIMEI_A = '${meta.line_name}';`,
      "machinelist",
    );
    setDefaultSelected(getMachineNames(meta));
  }, [meta?.department, meta?.line_name]);

  useEffect(() => {
    if (dlpmw?.key === "machinelist") {
      if (dlpmw.payload.length > 0) {
        setWor(dlpmw.payload);
      }
    }
  }, [dlpmw]);

  const getKey = (item: any) =>
    item.machine_no ?? item.machine_number ?? item.id ?? JSON.stringify(item);

  const filteredWwkr = array
    .filter((item) =>
      filter.some((key) => {
        const value = item[key];
        return value !== "" && value !== null && value !== undefined;
      }),
    )
    .filter((item) =>
      filter.some((key) =>
        item[key]?.toString().toLowerCase().includes(searchTerm),
      ),
    )
    .sort((a, b) =>
      (a[sort] ?? "").toString().localeCompare((b[sort] ?? "").toString()),
    );

  // ✅ ADD
  const addMachine = (item: any) => {
    setSelected((prev) => {
      const key = getKey(item);

      if (prev.length >= 10) {
        alert("You can only choose up to 10 machines.");
        return prev;
      }

      if (prev.some((s) => getKey(s) === key)) {
        return prev;
      }

      return [...prev, item];
    });
  };

  // ✅ BULK
  const bulkSelect10 = () => {
    setSelected((prev) => {
      const remainingSlots = 10 - prev.length;

      if (remainingSlots <= 0) {
        alert("Already selected 10 machines.");
        return prev;
      }

      const notSelected = filteredWwkr.filter(
        (item) => !prev.some((s) => getKey(s) === getKey(item)),
      );

      const toAdd = notSelected.slice(0, remainingSlots);

      return [...prev, ...toAdd];
    });
  };

  // ✅ REMOVE
  const removeMachine = (item: any) => {
    setSelected((prev) => prev.filter((s) => getKey(s) !== getKey(item)));
  };

  // ✅ MOVE
  const move = (index: number, direction: "up" | "down") => {
    setSelected((prev) => {
      const newList = [...prev];
      const targetIndex = direction === "up" ? index - 1 : index + 1;

      if (targetIndex < 0 || targetIndex >= newList.length) return prev;

      [newList[index], newList[targetIndex]] = [
        newList[targetIndex],
        newList[index],
      ];

      return newList;
    });
  };
  useEffect(() => {
    setGlobal("machine_items", ` ${selected?.length} / 10 `);
  }, [selected]);

  function SortableItem({ id, children }: any) {
    const { attributes, listeners, setNodeRef, transform, transition } =
      useSortable({ id });

    const style = {
      transform: CSS.Transform.toString(transform),
      transition,
    };

    return (
      <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
        {children}
      </div>
    );
  }

  return (
    <MacContext.Provider
      value={{
        move,
        removeMachine,
        bulkSelect10,
        addMachine,
        selected,
        setSelected,
        filteredWwkr,
        getKey,
        sort,
        setSearch,
        defaultselected,
      }}
    >
      {children}
    </MacContext.Provider>
  );
};
export const useMCtx = () => {
  const context = useContext(MacContext);
  if (context === null) {
    throw new Error(
      "useMachineCtx must be used within a MachineListCtx provider",
    );
  }
  return context;
};
