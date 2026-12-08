
-- P12 BAGIAN 1 NOMOR 1
-- 1. Membuat database
CREATE DATABASE krs_124140075;

-- 2. Menghubungkan ke database
-- \c krs_124140075

-- 3. Membuat tabel menggunakan schema.sql
-- \i 'C:/Users/lenovo/Downloads/Tugas2-html/pemweb/P12-starter/schema.sql'

-- 4. Memasukkan data awal menggunakan seed.sql
-- \i 'C:/Users/lenovo/Downloads/Tugas2-html/pemweb/P12-starter/seed.sql'

-- 5. Memeriksa tabel
-- \dt

-- 6. Memeriksa seluruh data mata kuliah
SELECT * FROM matkul;

-- 7. Memeriksa seluruh data mahasiswa
SELECT * FROM mahasiswa;

-- 8. Memeriksa seluruh data KRS
SELECT * FROM krs;


-- P12 BAGIAN 1 NOMOR 2
-- Menambahkan data mahasiswa
INSERT INTO mahasiswa (nim, nama)
VALUES ('124140075', 'Isnaini Febriana')
RETURNING id;

-- Mengambil tiga mata kuliah untuk semester 3
INSERT INTO krs (mahasiswa_id, matkul_id, semester)
VALUES
(4, 1, 3),
(4, 2, 3),
(4, 3, 3);

-- Memeriksa mata kuliah yang diambil mahasiswa
SELECT m.nim, m.nama, mk.kode,
       mk.nama AS mata_kuliah, k.semester
FROM krs k
JOIN mahasiswa m ON k.mahasiswa_id = m.id
JOIN matkul mk ON k.matkul_id = mk.id
WHERE m.nim = '124140075';

-- P12 BAGIAN 1 NOMOR 3
-- Menampilkan seluruh KRS mahasiswa semester 3
SELECT
    m.nim,
    m.nama AS nama_mahasiswa,
    mk.kode AS kode_matkul,
    mk.nama AS nama_matkul,
    mk.sks,
    k.semester
FROM krs k
JOIN mahasiswa m ON k.mahasiswa_id = m.id
JOIN matkul mk ON k.matkul_id = mk.id
WHERE k.semester = 3
ORDER BY m.nim, mk.kode;

-- P12 BAGIAN 1 NOMOR 4
-- Menghitung total SKS setiap mahasiswa
-- dan menampilkan mahasiswa dengan total SKS di atas 6

SELECT
    m.nim,
    m.nama,
    SUM(mk.sks) AS total_sks
FROM mahasiswa m
JOIN krs k ON m.id = k.mahasiswa_id
JOIN matkul mk ON k.matkul_id = mk.id
GROUP BY m.id, m.nim, m.nama
HAVING SUM(mk.sks) > 6
ORDER BY m.nim;