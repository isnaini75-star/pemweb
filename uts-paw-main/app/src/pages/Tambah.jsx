
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useKoleksi from '../hooks/useKoleksi.js'
import './Tambah.css'

const AWAL = { judul: '', kategori: 'Kuliner', kabupaten: 'Lampung Tengah', hargaTiket: '', jamBuka: '' }

export default function Tambah() {
  const { tambah } = useKoleksi()
  const navigate = useNavigate()
  const [form, setForm] = useState(AWAL)
  const [galat, setGalat] = useState('')
  const [menyimpan, setMenyimpan] = useState(false)

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const simpan = async (e) => {
    e.preventDefault()
    setGalat('')

    if (form.judul.trim().length < 3) {
      setGalat('Judul wajib diisi, minimal 3 karakter.')
      return
    }

    if (form.hargaTiket === '' || Number(form.hargaTiket) < 0 || !Number.isInteger(Number(form.hargaTiket))) {
      setGalat('Harga tiket harus berupa angka nol atau lebih.')
      return
    }

    if (!form.jamBuka.trim()) {
      setGalat('Jam buka wajib diisi.')
      return
    }

    try {
      setMenyimpan(true)
      await tambah({ ...form, judul: form.judul.trim() })
      navigate('/koleksi')
    } catch (err) {
      setGalat(err.message)
    } finally {
      setMenyimpan(false)
    }
  }

  return (
    <form className="formulir" onSubmit={simpan} noValidate>
      <h1 className="judul-tambah">Yuk, Tambahkan Wisata di Lampung ^_^</h1>
      <label htmlFor="judul">Judul</label>
      <input id="judul" name="judul" value={form.judul} onChange={ubah} />
      {galat && <p role="alert">{galat}</p>}
      <label htmlFor="kategori">Kategori</label>
      <select id="kategori wisata" name="kategori" value={form.kategori} onChange={ubah}>
        <option>Kuliner</option><option>Gunung</option><option>Pantai</option><option>Budaya</option>
      </select>
      <label htmlFor="kabupaten">Kabupaten</label>
      <select id="kabupaten" name="kabupaten" value={form.kabupaten} onChange={ubah}>
        <option>Lampung Selatan</option><option>Lampung Tengah</option><option>Lampung Barat</option><option>Lampung Utara</option><option>Lampung Timur</option><option>Tanggamus</option><option>Way Kanan</option><option>Tulang Bawang</option><option>Pesawaran</option><option>Pringsewu</option><option>Mesuji</option><option>Bandar Lampung</option><option>Metro</option><option>Tulang Bawang Barat</option><option>Pesisir Barat</option>
      </select>
      <label htmlFor="hargaTiket">Harga Tiket (Rp) </label>
      <input id="hargaTiket" name="hargaTiket" value={form.hargaTiket} onChange={ubah} placeholder=" contoh: 20000 " />
      <label htmlFor="jamBuka">Jam Buka </label>
      <input id="jamBuka" name="jamBuka" className="input-jam" value={form.jamBuka} onChange={ubah} placeholder="contoh: 07.00-18.00 WIB" />
      <button type="submit" disabled={menyimpan}>
        {menyimpan ? 'Menyimpan...' : 'Simpan'}
      </button>
    </form>
  )
}
