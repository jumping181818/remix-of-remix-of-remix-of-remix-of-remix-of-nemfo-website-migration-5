import { describe, expect, it } from "vitest";
import { JADWAL_RAKSA, filterJadwalRaksa, tanggalKegiatanRaksa, jadwalRaksaWaUrl } from "./raksa-jadwal";

describe("Raksa activity plans", () => {
  it("never invents confirmed dates for proposed activities", () => {
    expect(JADWAL_RAKSA.every((k) => k.tanggal === null && k.waktu === null)).toBe(true);
  });
  it("filters cleanups separately from events", () => {
    expect(filterJadwalRaksa("Bersih lingkungan").map((k) => k.id)).toEqual(["bersih-sungai", "bersih-pantai"]);
    expect(filterJadwalRaksa("Event").map((k) => k.id)).toEqual(["temu-relawan"]);
  });
  it("searches activities and regions", () => {
    expect(filterJadwalRaksa("Semua", "pesisiR").map((k) => k.id)).toEqual(["bersih-pantai"]);
  });
  it("formats confirmed dates in Indonesian and includes the selected activity in inquiries", () => {
    const k = JADWAL_RAKSA.find((item) => item.id === "bersih-sungai");
    if (!k) throw new Error("Missing cleanup activity");
    expect(tanggalKegiatanRaksa({ ...k, tanggal: "2026-12-20" })).toBe("20 Desember 2026");
    expect(new URL(jadwalRaksaWaUrl(k)).searchParams.get("text")).toContain(k.judul);
  });
});