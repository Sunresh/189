import * as fzstd from "fzstd";

export const decode = async (
  data: string | Blob | ArrayBuffer | Uint8Array | { type: "Buffer"; data: number[] }
): Promise<any | null> => {
  try {
    if (!data) return null;

    let bytes: Uint8Array | null = null;

    // ---------- STRING ----------
    if (typeof data === "string") {
      if (!data.trim()) return null;

      // JSON string
      try {
        return JSON.parse(data);
      } catch { }

      // Base64
      if (/^[A-Za-z0-9+/=]+$/.test(data)) {
        const binary = atob(data);
        bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
      } else {
        return data;
      }
    }

    // ---------- NODE BUFFER JSON ----------
    else if (
      typeof data === "object" &&
      (data as any).type === "Buffer" &&
      Array.isArray((data as any).data)
    ) {
      bytes = new Uint8Array((data as any).data);
    }

    // ---------- BLOB ----------
    else if (data instanceof Blob) {
      bytes = new Uint8Array(await data.arrayBuffer());
    }

    // ---------- ARRAYBUFFER ----------
    else if (data instanceof ArrayBuffer) {
      bytes = new Uint8Array(data);
    }

    // ---------- UINT8ARRAY ----------
    else if (data instanceof Uint8Array) {
      bytes = data;
    }

    if (!bytes || bytes.length === 0) return null;

    // ping / heartbeat
    if (bytes.length === 1 && bytes[0] === 0x00) return null;

    let text: string | null = null;

    // ---------- ZSTD ----------
    if (
      bytes.length > 4 &&
      bytes[0] === 0x28 &&
      bytes[1] === 0xb5 &&
      bytes[2] === 0x2f &&
      bytes[3] === 0xfd
    ) {
      text = new TextDecoder().decode(fzstd.decompress(bytes));
    }

    // ---------- GZIP ----------
    else if (bytes[0] === 0x1f && bytes[1] === 0x8b) {
      const ds = new DecompressionStream("gzip");
      const stream = new Response(
        new Blob([bytes.buffer as ArrayBuffer]).stream().pipeThrough(ds)
      );
      text = await stream.text();
    }

    // ---------- DEFLATE ----------
    else if (bytes[0] === 0x78) {
      const ds = new DecompressionStream("deflate");
      const stream = new Response(
        new Blob([bytes.buffer as ArrayBuffer]).stream().pipeThrough(ds)
      );
      text = await stream.text();
    }

    // ---------- PLAIN TEXT ----------
    else {
      text = new TextDecoder().decode(bytes);
    }

    if (!text) return null;

    try {
      return JSON.parse(text);
    } catch {
      return text;
    }
  } catch (err) {
    console.error("Decode failed:", err);
    return null;
  }
};