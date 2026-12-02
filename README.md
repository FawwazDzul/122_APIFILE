# 122_APIFILE

Service REST API menggunakan Express.js, PostgreSQL (Sequelize), bcrypt untuk hashing password, JWT untuk autentikasi, dan Multer untuk upload file gambar komik.

## Endpoint API

### Auth (Penulis)
- `POST /api/register` — Registrasi penulis baru (password di-hash dengan bcrypt)
- `POST /api/login` — Login penulis dan mendapatkan JWT Bearer Token

### Genre (Memerlukan Bearer Token)
- `GET /api/genre` — Menampilkan semua genre
- `GET /api/genre/:id` — Menampilkan detail genre berdasarkan ID
- `POST /api/genre` — Menambahkan genre baru
- `PUT /api/genre/:id` — Memperbarui data genre berdasarkan ID
- `DELETE /api/genre/:id` — Menghapus genre berdasarkan ID

### Komik (Memerlukan Bearer Token)
- `GET /api/komik` — Menampilkan semua komik beserta relasi penulis dan genre
- `GET /api/komik/:id` — Menampilkan detail komik berdasarkan ID
- `POST /api/komik` — Menambahkan komik baru (mendukung upload gambar via `form-data` field `gambar`)
- `PUT /api/komik/:id` — Memperbarui komik berdasarkan ID (mendukung update gambar via `form-data` field `gambar`)
- `DELETE /api/komik/:id` — Menghapus komik berdasarkan ID

## Cara Menjalankan

```bash
npm install
npm start
```

Server berjalan di `http://localhost:3000`.

## Hasil Testing Postman

### 1. Register (`POST /api/register`)
<!-- Taruh screenshot hasil testing Register di sini -->

### 2. Login (`POST /api/login`)
<!-- Taruh screenshot hasil testing Login di sini -->

### 3. Genre

#### Create Genre (`POST /api/genre`)
<!-- Taruh screenshot hasil testing Create Genre di sini -->

#### Get All Genre (`GET /api/genre`)
<!-- Taruh screenshot hasil testing Get All Genre di sini -->

#### Get Genre by ID (`GET /api/genre/:id`)
<!-- Taruh screenshot hasil testing Get Genre by ID di sini -->

#### Update Genre (`PUT /api/genre/:id`)
<!-- Taruh screenshot hasil testing Update Genre di sini -->

#### Delete Genre (`DELETE /api/genre/:id`)
<!-- Taruh screenshot hasil testing Delete Genre di sini -->

### 4. Komik

#### Create Komik + Upload File (`POST /api/komik`)
<!-- Taruh screenshot hasil testing Create Komik dengan upload file di sini -->

#### Get All Komik (`GET /api/komik`)
<!-- Taruh screenshot hasil testing Get All Komik di sini -->

#### Get Komik by ID (`GET /api/komik/:id`)
<!-- Taruh screenshot hasil testing Get Komik by ID di sini -->

#### Update Komik (`PUT /api/komik/:id`)
<!-- Taruh screenshot hasil testing Update Komik di sini -->

#### Delete Komik (`DELETE /api/komik/:id`)
<!-- Taruh screenshot hasil testing Delete Komik di sini -->
