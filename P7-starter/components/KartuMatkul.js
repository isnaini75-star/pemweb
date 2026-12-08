// TODO 1.1: komponen KartuMatkul({ kode, nama, sks }) berupa <article> bergaya kartu.module.css
import styles from "./kartu.module.css";

export default function KartuMatkul({ kode, nama, sks, onAmbil }) {
  return (
    <article className={styles.kartu}>
      <h2>{nama}</h2>
      <p>Kode: {kode}</p>
      <p>SKS: {sks}</p>
      <button onClick={onAmbil}>Ambil Mata Kuliah</button>
    </article>
  );
}
