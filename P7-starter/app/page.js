"use client";

import { useState, useEffect } from "react";
import KartuMatkul from "../components/KartuMatkul";

// TODO 1.2: tampilkan 3 + (A mod 3) KartuMatkul dengan map dan key
const BATAS_SKS = 27;

export default function Beranda() {
  // TODO 1.2: menyiapkan data mata kuliah
  const [matkul, setMatkul] = useState([]);

  // Form tambah mata kuliah
const [form, setForm] = useState({
  kode: "",
  nama: "",
  sks: "",
});

const [pesanError, setPesanError] = useState({});
const [errorUmum, setErrorUmum] = useState("");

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

  // Fungsi tambah mata kuliah
async function tambahMatkul(e) {
  e.preventDefault();

  setPesanError({});
  setErrorUmum("");

  const dataKirim = {
    kode: form.kode,
    nama: form.nama,
    sks: Number(form.sks),
  };

  try {
    const response = await fetch("http://127.0.0.1:8000/matkul", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dataKirim),
    });

    const hasil = await response.json();

    if (response.status === 422) {
      const errors = {};

      hasil.detail.forEach((item) => {
        const field = item.loc[item.loc.length - 1];
        errors[field] = item.msg;
      });

      setPesanError(errors);
      return;
    }

    if (!response.ok) {
      setErrorUmum(hasil.detail || "Gagal menambahkan mata kuliah");
      return;
    }

    setMatkul([...matkul, hasil]);

    setForm({
      kode: "",
      nama: "",
      sks: "",
    });
  } catch (err) {
    setErrorUmum("Tidak dapat terhubung ke server FastAPI");
  }
}

  return (
    <main>
      <h1>Mata Kuliah</h1>

      <h2>Tambah Mata Kuliah</h2>

  <form onSubmit={tambahMatkul}>
    <div>
      <label>Kode Mata Kuliah</label>
      <input
        type="text"
        value={form.kode}
        onChange={(e) =>
          setForm({ ...form, kode: e.target.value })
        }
      />
      {pesanError.kode && (
        <p role="alert">{pesanError.kode}</p>
      )}
    </div>

    <div>
      <label>Nama Mata Kuliah</label>
      <input
        type="text"
        value={form.nama}
        onChange={(e) =>
          setForm({ ...form, nama: e.target.value })
        }
      />
      {pesanError.nama && (
        <p role="alert">{pesanError.nama}</p>
      )}
    </div>

    <div>
      <label>SKS</label>
      <input
        type="number"
        value={form.sks}
        onChange={(e) =>
          setForm({ ...form, sks: e.target.value })
        }
      />
      {pesanError.sks && (
        <p role="alert">{pesanError.sks}</p>
      )}
    </div>

    {errorUmum && <p role="alert">{errorUmum}</p>}

    <button type="submit">Tambah Mata Kuliah</button>
</form>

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
