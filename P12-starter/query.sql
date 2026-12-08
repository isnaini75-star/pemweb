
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
