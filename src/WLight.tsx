import { useEffect, useState } from "react";
import { useMachineCtx } from "./useMachineCtx";

export function WLight({ alldata, closemod }: any) {
  const { t, sendMd } = useMachineCtx();
  const [mdata, setMdata] = useState([]);
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [selectedKeys, setSelectedKeys] = useState(new Set<string>());
  useEffect(() => {
    const ds = alldata.filter((v: any) => v.value === 1);
    setMdata(ds);
  }, [alldata]);
  const toggleSelection = (key: string) => {
    setSelectedKeys((prev) => {
      const newSet = new Set(prev);
      newSet.has(key) ? newSet.delete(key) : newSet.add(key);
      return newSet;
    });
  };
  const toggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedKeys(new Set());
      setIsAllSelected(false);
    } else {
      const allKeys = mdata.map((item: any) => item.key);
      setSelectedKeys(new Set(allKeys));
      setIsAllSelected(true);
    }
  };
  const selectByValue = (value: any) => {
    const keysToSelect = mdata
      .filter((item: any) => item.value === value)
      .map((item: any) => item.key);
    setSelectedKeys(new Set(keysToSelect));

    setIsAllSelected(false);
  };
  const getSelectedData = () => {
    return mdata.filter((item: any) => selectedKeys.has(item.key));
  };
  function confirmSelection(selected: any[]) {
    const sel = selected.map((v: any) => v.key); // ["colA", "colB"]
    const selv = selected.map((v: any) => (v.value === 1 ? 0 : 1)); // ["valueA", "valueB"]
    const setClause = sel.map((key, i) => `${key} = ${selv[i]}`).join(", ");
    const sql = `UPDATE machinehyaku SET ${setClause} WHERE id_ = 1;`;
    sendMd(sql);
    setSelectedKeys(new Set());
    setIsAllSelected(false);
  }
  function handleBatch() {
    const selectedData = getSelectedData();
    if (confirmSelection) {
      confirmSelection(selectedData);
    }
    closemod();
  }
  function fi(line: string) {
    const m = line.match(/\d+$/);
    return m ? parseInt(m[0], 10) : null;
  }
  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: "1rem",
          padding: "0.5rem",
          marginBottom: "1rem",
          backgroundColor: "#f5f5f5",
          alignItems: "center",
        }}
      >
        <button
          onClick={toggleSelectAll}
          style={{
            padding: "0.5rem 1rem",
            backgroundColor: isAllSelected ? "#ff4444" : "#4CAF50",
            color: "white",
            fontSize: "1.5rem",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          {isAllSelected ? t("deselect_all") : t("select_all")}
        </button>

        <button
          onClick={handleBatch}
          disabled={selectedKeys.size === 0}
          style={{
            padding: "0.5rem 1rem",
            backgroundColor: selectedKeys.size === 0 ? "#ccc" : "#2196F3",
            color: "white",
            fontSize: "1.5rem",
            border: "none",
            borderRadius: "4px",
            cursor: selectedKeys.size === 0 ? "not-allowed" : "pointer",
            fontWeight: "bold",
          }}
        >
          {t("confirm")}: ({selectedKeys.size})
        </button>

        {/* Quick filter buttons by value */}
        <div style={{ display: "flex", gap: "0.5rem", marginLeft: "auto" }}>
          <button
            onClick={() => selectByValue(0)}
            style={{
              padding: "0.3rem 0.8rem",
              backgroundColor: "#ff9800",
              color: "white",
              border: "none",
              borderRadius: "4px",
              fontSize: "1.5rem",
              cursor: "pointer",
            }}
          >
            {t("select_inactives")}
          </button>
          <button
            onClick={() => selectByValue(1)}
            style={{
              padding: "0.3rem 0.8rem",
              backgroundColor: "#4caf50",
              color: "white",
              border: "none",
              borderRadius: "4px",
              fontSize: "1.5rem",
              cursor: "pointer",
            }}
          >
            {t("select_actives")}
          </button>
        </div>
      </div>

      {/* Machine Grid */}
      <div
        style={{
          display: "grid",
          gap: "2.5rem 0.5rem",
          padding: "0.5rem",
          gridTemplateColumns: "repeat(8, 1fr)",
        }}
      >
        {mdata.map((item: any, index: any) => (
          <div
            key={index}
            onClick={() => toggleSelection(item.key)}
            style={{
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0.75rem 1rem",
              borderRadius: "6px",
              backgroundColor: selectedKeys.has(item.key)
                ? `${item.background}cc` // Add transparency when selected
                : item.background,
              color: item.textColor,
              transition: "all 0.2s ease",
              textWrap: "wrap",
              wordBreak: "break-all",
              cursor: "pointer",
              boxShadow: selectedKeys.has(item.key)
                ? "0 0 0 2px #2196F3, 0 2px 4px rgba(0,0,0,0.2)"
                : "0 1px 2px rgba(0,0,0,0.1)",
              position: "relative",
              transform: selectedKeys.has(item.key)
                ? item.value === 0
                  ? "scale(1.02) translateY(-2px)"
                  : "scale(1.02)"
                : item.value === 0
                  ? "translateY(32px)"
                  : "scale(1)",
            }}
            title={`${item.khanji}: ${item.value}`}
          >
            {selectedKeys.has(item.key) && (
              <div
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-8px",
                  width: "20px",
                  height: "20px",
                  backgroundColor: "#2196F3",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: "12px",
                  fontWeight: "bold",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
                }}
              >
                ✓
              </div>
            )}
            <div style={{ alignItems: "center", gap: "0.75rem" }}>
              <div
                style={{
                  fontSize: "1rem",
                  opacity: 0.9,
                  border: "1px solid #333",
                }}
              >
                {t("machine")}
                {fi(item.key)}
              </div>
              <div
                style={{
                  fontSize: "1rem",
                  opacity: 0.9,
                }}
              >
                {item.khanji}
              </div>
            </div>
          </div>
        ))}
      </div>
      {selectedKeys.size > 0 && (
        <div
          style={{
            marginTop: "33px",
            padding: "0.75rem",
            backgroundColor: "#e3f2fd",
            borderRadius: "6px",
            fontSize: "0.9rem",
            textAlign: "center",
          }}
        >
          Selected {selectedKeys.size} item(s):{" "}
          {Array.from(selectedKeys).sort().join(", ")}
        </div>
      )}
    </div>
  );
}
