"use client";

import { useState, useEffect } from "react";
import KartuMatkul from "../components/KartuMatkul";

// TODO 1.2: tampilkan 3 + (A mod 3) KartuMatkul dengan map dan key
const BATAS_SKS = 27;

export default function Beranda() {
  // TODO 1.2: menyiapkan data mata kuliah
  const [matkul, setMatkul] = useState([]);

  // TODO 2: tombol Ambil mata kuliah, total SKS di atas, batas 20 + B SKS
  const [diambil, setDiambil] = useState([]);

  const totalSKS = diambil.reduce(
    (total, item) => total + item.sks,
    0
  );

  function ambilMatkul(item) {
    if (diambil.some((m) => m.kode === item.kode)) {
      alert("Mata kuliah sudah diambil!");
      return;
    }

    if (totalSKS + item.sks > BATAS_SKS) {
      alert("Batas maksimal SKS terlampaui!");
      return;
    }

    setDiambil([...diambil, item]);
  }

  // TODO 3: ganti array tetap dengan data dari FastAPI
  const [memuat, setMemuat] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/matkul")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Gagal mengambil data mata kuliah");
        }
        return response.json();
      })
      .then((data) => {
        setMatkul(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setMemuat(false);
      });
  }, []);

  return (
    <main>
      <h1>Mata Kuliah</h1>

      <h3>
        Total SKS: {totalSKS} / {BATAS_SKS}
      </h3>

      {memuat && <p>Memuat data mata kuliah...</p>}

      {error && (
        <p role="alert">Gagal memuat data: {error}</p>
      )}

      {!memuat && !error && matkul.length === 0 && (
        <p>Belum ada data mata kuliah.</p>
      )}

      {!memuat &&
        !error &&
        matkul.map((item) => (
          <KartuMatkul
            key={item.kode}
            kode={item.kode}
            nama={item.nama}
            sks={item.sks}
            onAmbil={() => ambilMatkul(item)}
          />
        ))}
    </main>
  );
}
