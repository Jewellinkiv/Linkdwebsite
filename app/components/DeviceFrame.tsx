import type { CSSProperties, ReactElement } from "react";
import BrandPreview, { type BrandPreviewKind } from "./BrandPreview";
import SystemPreview, { type PreviewWorkflow } from "./SystemPreview";

const systemScreens: Record<string, PreviewWorkflow> = {
  "linkd-pos-cart-demo-v2.webp": "pos",
  "linkd-pos-cart-demo-card-v2.webp": "pos",
  "04-crm-clienteling.webp": "crm",
  "03-sms-inbox.webp": "inbox",
  "02-web-chat.webp": "webchat",
  "07-timepiece-wishlist.webp": "timepieces",
  "linkd-inventory.webp": "inventory",
  "linkd-services-repairs.webp": "repairs",
};

// Crop only presentation padding / browser chrome, never the application columns.
// Coordinates are in the original asset's pixels; the source files stay intact.
const screenBounds: Record<string, [number, number, number, number]> = {
  "linkd-pos-cart-demo-card-v2.webp": [40, 190, 1720, 820],
  "linkd-inventory.webp": [82, 163, 1636, 920],
  "linkd-services-repairs.webp": [129, 101, 1542, 1042],
  "linkd-reporting.webp": [82, 126, 1636, 997],
};

type ScreenImage = ReactElement<{ src: string; width: number; height: number }>;

export default function DeviceFrame({ kind = "mac", children, preview }: { kind?: "mac" | "ipad" | "ipad-landscape"; children?: ScreenImage; preview?: PreviewWorkflow | BrandPreviewKind }) {
  const { src, width, height } = children?.props ?? { src: "", width: 1440, height: 900 };
  const brandPreview = preview === "jewelhire" || preview === "countretail" || preview === "reporting" ? preview : src.endsWith("linkd-reporting.webp") ? "reporting" : null;
  const workflow = brandPreview ? undefined : (preview as PreviewWorkflow | undefined) ?? systemScreens[src.split("/").pop() ?? ""];
  const [x, y, screenWidth, screenHeight] = src.startsWith("/assets/demo-ui/")
    ? [84, 84, width - 168, height - 168]
    : screenBounds[src.split("/").pop() ?? ""] ?? [0, 0, width, height];
  const style = {
    "--screen-ratio": workflow || brandPreview ? "16 / 10" : `${screenWidth} / ${screenHeight}`,
    "--screen-image-width": `${width / screenWidth * 100}%`,
    "--screen-image-height": `${height / screenHeight * 100}%`,
    "--screen-image-left": `${-x / screenWidth * 100}%`,
    "--screen-image-top": `${-y / screenHeight * 100}%`,
  } as CSSProperties;
  return <div className={`device-frame device-${kind}${kind === "ipad-landscape" ? " device-ipad" : ""}`} style={style}>
    <div className="device-lid">
      <span className="device-camera" aria-hidden="true" />
      <div className="device-screen" tabIndex={kind === "ipad" ? 0 : undefined} role={kind === "ipad" ? "region" : undefined} aria-label={kind === "ipad" ? "Scrollable iPad product preview" : undefined}>{brandPreview ? <BrandPreview kind={brandPreview} /> : workflow ? <SystemPreview workflow={workflow} /> : <div className="device-content">{children}</div>}</div>
    </div>
    {kind === "mac" ? <div className="device-base" aria-hidden="true"><span /></div> : <span className="device-home-bar" aria-hidden="true" />}
  </div>;
}
