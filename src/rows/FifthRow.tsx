import { LabelStatus } from "../LabelStatus";
export function FifthRow() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(10, 1fr)",
        gridTemplateRows: "1fr",
        gap: "10px",
        backgroundColor: "#f9f9f9",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <LabelStatus
        ky={"A_譛晉､ｼ"}
        text={"譛晉､ｼ"}
        alpha={"A"}
        bg={"white"}
        color={"navy"}
      />
      <LabelStatus
        ky={"B_轤ｹ讀"}
        text={"轤ｹ讀"}
        alpha={"B"}
        bg={"lightpink"}
        color={"navy"}
      />
      <LabelStatus
        ky={"C_蟇ｸ豕輔メ繧ｧ繝・け"}
        text={"蟇ｸ豕輔メ繧ｧ繝・け"}
        alpha={"C"}
        bg={"maroon"}
        color={"white"}
      />
      <LabelStatus
        ky={"D_谿ｵ蜿悶ｊ"}
        text={"谿ｵ蜿悶ｊ"}
        alpha={"D"}
        bg={"teal"}
        color={"white"}
      />
      <LabelStatus
        ky={"E_蛻・・莠､謠"}
        text={"蛻・・莠､謠"}
        alpha={"E"}
        bg={"blue"}
        color={"white"}
        isTool={true}
      />
      <LabelStatus
        ky={"F_陬ｽ蜩・°謳ｬ"}
        text={"陬ｽ蜩・°謳ｬ"}
        alpha={"F"}
        bg={"greenyellow"}
        color={"navy"}
      />
      <LabelStatus
        ky={"G_譚先侭蠕・■"}
        text={"譚先侭蠕・■"}
        alpha={"G"}
        bg={"yellow"}
        color={"navy"}
      />
      <LabelStatus
        ky={"H_谿ｵ蜿悶ｊ蠕・■"}
        text={"谿ｵ蜿悶ｊ蠕・■"}
        alpha={"H"}
        bg={"deeppink"}
        color={"white"}
      />
      <LabelStatus
        ky={"I_貂・祉"}
        text={"貂・祉"}
        alpha={"I"}
        bg={"black"}
        color={"white"}
      />
      <LabelStatus
        ky={"J_譖ｸ鬘櫁ｨ伜・"}
        text={"譖ｸ鬘櫁ｨ伜・"}
        alpha={"J"}
        bg={"burlywood"}
        color={"navy"}
      />
    </div>
  );
}
