"use client";

import { useRef } from "react";
import { Copy, Download } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import { TimeText } from "@/components/shared/time-text";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { copyLink } from "@/lib/copy-link";

type Props = { path: string; expiresAt: string };

export function ShareLink({ path, expiresAt }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const url = window.location.origin + path;

  function downloadQr() {
    const link = document.createElement("a");
    link.href = canvasRef.current!.toDataURL("image/png");
    link.download = "form-qr.png";
    link.click();
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input readOnly aria-label="Form link" value={url} />
        <Button onClick={() => copyLink(path)}>
          <Copy aria-hidden />
          Copy
        </Button>
      </div>
      <div className="flex items-center gap-4">
        <QRCodeCanvas ref={canvasRef} value={url} size={112} marginSize={2} />
        <div className="space-y-3">
          <p>
            Closes on{" "}
            <span className="font-medium">
              <TimeText value={expiresAt} />
            </span>
          </p>
          <Button variant="outline" onClick={downloadQr}>
            <Download aria-hidden />
            Download QR
          </Button>
        </div>
      </div>
    </div>
  );
}
