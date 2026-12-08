
import { useEffect, useState } from 'react'
import { KoleksiContext } from './KoleksiContext.js'

const API_URL = 'http://127.0.0.1:8000/api/items'

const kategoriKeId = {
  Pantai: 1,
  Gunung: 2,
  Budaya: 3,
  Kuliner: 4,
}

const idKeKategori = {
  1: 'Pantai',
  2: 'Gunung',
  3: 'Budaya',
  4: 'Kuliner',
}

function ubahFormat(item) {
  return {
    id: String(item.id),
    judul: item.judul,
    kategori: idKeKategori[item.kategori_id],
    kabupaten: item.kabupaten,
    hargaTiket: item.harga_tiket,
    jamBuka: item.jam_buka,
  }
}

export function KoleksiProvider({ children }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function muat() {
      try {
        const res = await fetch(API_URL)
        if (!res.ok) throw new Error(`Gagal memuat data (status ${res.status})`)
        const data = await res.json()
        setItems(data.map(ubahFormat))
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    muat()
  }, [])

  const tambah = async (item) => {
    const data = {
      judul: item.judul,
      kategori_id: kategoriKeId[item.kategori],
      kabupaten: item.kabupaten,
      harga_tiket: Number(item.hargaTiket),
      jam_buka: item.jamBuka,
    }

    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })

    if (!res.ok) {
      const hasil = await res.json()
      throw new Error(hasil.detail || 'Gagal menambahkan data')
    }

    const hasil = await res.json()
    setItems((lama) => [...lama, ubahFormat(hasil)])
  }

  const hapus = async (id) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    })

    if (!res.ok) {
      const hasil = await res.json()
      throw new Error(hasil.detail || 'Gagal menghapus data')
    }

    setItems((lama) => lama.filter((item) => item.id !== String(id)))
  }

  return (
    <KoleksiContext.Provider value={{ items, loading, error, tambah, hapus }}>
      {children}
    </KoleksiContext.Provider>
  )
}
