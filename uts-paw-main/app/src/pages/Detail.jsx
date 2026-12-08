
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useState } from 'react'
import useKoleksi from '../hooks/useKoleksi.js'

export default function Detail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { items, loading, hapus } = useKoleksi()
  const [galat, setGalat] = useState('')
  const [menghapus, setMenghapus] = useState(false)
  const item = items.find((i) => String(i.id) === id)

  if (loading) return <p>Memuat data...</p>
  if (!item) {
    return (
      <section>
        <h1>Item tidak ditemukan</h1>
        <Link to="/koleksi">Kembali ke koleksi</Link>
      </section>
    )
  }

  const konfirmasiHapus = async () => {
    if (!window.confirm(`Hapus "${item.judul}"?`)) return

    try {
      setMenghapus(true)
      setGalat('')
      await hapus(item.id)
      navigate('/koleksi')
    } catch (err) {
      setGalat(err.message)
      setMenghapus(false)
    }
  }

  return (
    <section>
      <h1>{item.judul}</h1>
      <dl>
        <dt>kabupaten</dt>
        <dd>{item.kabupaten}</dd>
        <dt>Harga Tiket (Rp)</dt>
        <dd>{item.hargaTiket}</dd>
        <dt>Jam Buka</dt>
        <dd>{item.jamBuka}</dd>
      </dl>
      {galat && <p role="alert">Gagal menghapus: {galat}</p>}
      <div className="aksi">
        <button
          type="button"
          className="aksi-hapus"
          onClick={konfirmasiHapus}
          disabled={menghapus}
        >
          {menghapus ? 'Menghapus...' : 'Hapus'}
        </button>
        <Link to="/koleksi" className="aksi-kembali">Kembali</Link>
      </div>
    </section>
  )
}
