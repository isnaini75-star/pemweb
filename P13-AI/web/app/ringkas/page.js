"use client";

import { useRef, useState } from "react";

const API_URL = "http://127.0.0.1:8001/ringkas";

// TODO 3: textarea, tombol Ringkas (mati saat memuat), teks status dengan perkiraan waktu,
//tombol Batalkan (AbortController), hasil berlabel "Dibuat AI" yang bisa diedit, pesan galat untuk 502

export default function Ringkas() {
  const [teks, setTeks] = useState("");
  const [hasil, setHasil] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pesan, setPesan] = useState("");
  const [galat, setGalat] = useState("");
  const controllerRef = useRef(null);

  async function handleRingkas() {
    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setGalat("");
    setPesan("AI sedang memproses. Proses biasanya membutuhkan beberapa detik.");
    setHasil(null);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ teks }),
        signal: controller.signal,
      });

      const data = await response.json();

      if (!response.ok) {
        const detail = Array.isArray(data.detail)
          ? data.detail.map((item) => item.msg).join(", ")
          : data.detail || "Terjadi kesalahan pada server.";

        const error = new Error(detail);
        error.status = response.status;
        throw error;
      }

      setHasil(data);
      setPesan("Ringkasan berhasil dibuat.");
    } catch (error) {
      if (error.name === "AbortError") {
        setPesan("Proses berhasil dibatalkan.");
      } else if (error.status === 502) {
        setGalat("AI gagal menghasilkan ringkasan yang valid. Silakan coba lagi.");
        setPesan("");
      } else {
        setGalat("Tidak dapat terhubung ke server API. Pastikan server FastAPI sedang berjalan.");
        setPesan("");
      }
    } finally {
      setLoading(false);
      controllerRef.current = null;
    }
  }

  function handleBatal() {
    controllerRef.current?.abort();
  }

  function ubahPoin(index, nilai) {
    setHasil((sebelumnya) => ({
      ...sebelumnya,
      poin: sebelumnya.poin.map((poin, i) =>
        i === index ? nilai : poin
      ),
    }));
  }

  return (
    <main style={{ maxWidth: "700px", margin: "40px auto", padding: "20px" }}>
      <h1>Ringkas Deskripsi Wisata</h1>

      <label htmlFor="teks">
        Masukkan deskripsi tempat wisata:
      </label>

      <textarea
        id="teks"
        value={teks}
        onChange={(e) => setTeks(e.target.value)}
        placeholder="Tuliskan deskripsi tempat wisata minimal 50 karakter..."
        rows={7}
        maxLength={4500}
        style={{ width: "100%", padding: "12px", marginTop: "10px" }}
      />

      <p>{teks.length}/4500 karakter</p>

      <button
        onClick={handleRingkas}
        disabled={loading || teks.trim().length < 50}
      >
        {loading ? "Memproses..." : "Ringkas"}
      </button>

      {loading && (
        <button onClick={handleBatal} style={{ marginLeft: "10px" }}>
          Batalkan
        </button>
      )}

      {pesan && <p role="status">{pesan}</p>}

      {galat && (
        <p role="alert" style={{ color: "red" }}>
          {galat}
        </p>
      )}

      {hasil && (
        <section style={{ marginTop: "25px" }}>
          <h2>Hasil Ringkasan</h2>
          <p><strong>Dibuat AI</strong></p>

          <label>Kategori wisata:</label>
          <select
            value={hasil.kategori}
            onChange={(e) =>
              setHasil({ ...hasil, kategori: e.target.value })
            }
          >
            <option value="Gunung">Gunung</option>
            <option value="Pantai">Pantai</option>
            <option value="Kuliner">Kuliner</option>
            <option value="Budaya">Budaya</option>
          </select>

          <h3>Poin Ringkasan (bisa diedit):</h3>

          {hasil.poin.map((poin, index) => (
            <textarea
              key={index}
              value={poin}
              onChange={(e) => ubahPoin(index, e.target.value)}
              rows={2}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "10px",
              }}
            />
          ))}
        </section>
      )}
    </main>
  );
}
