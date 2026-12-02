import { describe, expect, it } from "vitest";
import { validasiMintaSaran } from "./raksa-saran-sampah";
describe("validasiMintaSaran", () => {
  it("butuh foto atau penjelasan", () => expect(validasiMintaSaran({ deskripsi: " ", foto: null })).not.toBeNull());
  it("menerima penjelasan saja", () => expect(validasiMintaSaran({ deskripsi: "botol plastik", foto: null })).toBeNull());
  it("menolak berkas bukan gambar", () => expect(validasiMintaSaran({ deskripsi: "", foto: "data:application/pdf;base64,AAA" })).not.toBeNull());
  it("menolak foto lebih dari 4 MB", () => expect(validasiMintaSaran({ deskripsi: "", foto: "data:image/png;base64," + "A".repeat(6_000_000) })).not.toBeNull());
});
