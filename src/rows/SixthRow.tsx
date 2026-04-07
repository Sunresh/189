import { LabelStatus } from "../LabelStatus";
import { LanguageSwitcher, useMachineCtx } from "../useMachineCtx";

export function SixthRow() {
  const { t, meta } = useMachineCtx();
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
        ky={"K_險育判菫ｮ逅"}
        text={"險育判莨第ｭ｢"}
        alpha={"K"}
        bg={"coral"}
        color={"white"}
      />
      <LabelStatus
        ky={"L_謨・囿"}
        text={"謨・囿"}
        alpha={"L"}
        bg={"purple"}
        color={"white"}
      />
      <LabelStatus
        ky={"M_驕ｸ蛻･"}
        text={"驕ｸ蛻･"}
        alpha={"M"}
        bg={"lavender"}
        color={"navy"}
      />
      <LabelStatus
        ky={"N_菫ｮ豁｣"}
        text={"菫ｮ豁｣"}
        alpha={"N"}
        bg={"olive"}
        color={"white"}
      />
      <LabelStatus
        ky={"O_莨晞＃謨呵ご"}
        text={"莨晞＃謨呵ご"}
        alpha={"O"}
        bg={"springgreen"}
        color={"navy"}
      />
      <LabelStatus
        ky={"P_縺昴・莉"}
        text={"縺昴・莉"}
        alpha={"P"}
        bg={"lemonchiffon"}
        color={"navy"}
      />
      <LabelStatus
        ky={"X2"}
        text={"縺昴・莉・"}
        alpha={"X2"}
        bg={"lemonchiffon"}
        color={"navy"}
      />
      <LabelStatus
        ky={"X3"}
        text={"縺昴・莉・"}
        alpha={"X3"}
        bg={"lemonchiffon"}
        color={"navy"}
      />
      <LabelStatus
        ky={"X4"}
        text={"縺昴・莉・"}
        alpha={"X4"}
        bg={"lemonchiffon"}
        color={"navy"}
      />
      <LabelStatus
        ky={"X5"}
        text={"縺昴・莉・"}
        alpha={"X5"}
        bg={"lemonchiffon"}
        color={"navy"}
      />

    </div>
  );
}
