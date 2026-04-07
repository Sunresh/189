import { useMachineCtx } from "./useMachineCtx";
export function LabelStatus({
  ky,
  text,
  alpha,
  bg,
  color,
  isTool = false,
}: any) {
  const { t } = useMachineCtx();
  return (
    <div
      className="myele"
      style={{
        display: "grid",
        justifyContent: "center",
        fontWeight: "500",
        background: bg,
        color: color,
        height: "10vh",
        cursor: "pointer",
        placeItems: "center",
      }}
    >
      <div
        style={{
          justifyContent: "center",
          alignItems: "center",
          fontSize: "1rem",
        }}
      >
        {alpha}
      </div>
      <div
        style={{
          fontSize: "1rem",
          whiteSpace: "normal",
          wordBreak: "break-word",
        }}
      >
        {t(`status.${alpha}`)}
      </div>
    </div>
  );
}
