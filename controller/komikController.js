const fs = require("fs");
const path = require("path");
const db = require("../models");

const Komik = db.Komik;
const Penulis = db.Penulis;
const Genre = db.Genre;

function parseGenreIds(genre_ids) {
    if (genre_ids === undefined || genre_ids === null || genre_ids === "") {
        return null;
    }

    if (Array.isArray(genre_ids)) {
        return genre_ids.map(Number).filter((id) => !Number.isNaN(id));
    }

    if (typeof genre_ids === "number") {
        return [genre_ids];
    }

    if (typeof genre_ids === "string") {
        try {
            const parsed = JSON.parse(genre_ids);
            if (Array.isArray(parsed)) {
                return parsed.map(Number).filter((id) => !Number.isNaN(id));
            }
            if (typeof parsed === "number") {
                return [parsed];
            }
        } catch {
            return genre_ids
                .split(",")
                .map((item) => Number(item.trim()))
                .filter((id) => !Number.isNaN(id));
        }
    }

    return [];
}

async function getAll(req, res) {
    try {
        const komik = await Komik.findAll({
            include: [
                {
                    model: Penulis,
                    as: "penulis",
                    attributes: ["id", "nama", "email"]
                },
                {
                    model: Genre,
                    as: "genre",
                    through: {
                        attributes: []
                    }
                }
            ]
        });

        return res.status(200).json(komik);
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

async function getById(req, res) {
    try {
        const { id } = req.params;

        const komik = await Komik.findByPk(id, {
            include: [
                {
                    model: Penulis,
                    as: "penulis",
                    attributes: ["id", "nama", "email"]
                },
                {
                    model: Genre,
                    as: "genre",
                    through: {
                        attributes: []
                    }
                }
            ]
        });

        if (!komik) {
            return res.status(404).json({
                message: "Komik tidak ditemukan."
            });
        }

        return res.status(200).json(komik);
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

async function create(req, res) {
    try {
        const {
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id,
            genre_ids
        } = req.body || {};

        if (!judul || !sinopsis || !tahun_terbit || !penulis_id) {
            return res.status(400).json({
                message: "Judul, sinopsis, tahun_terbit, dan penulis_id wajib diisi."
            });
        }

        const penulis = await Penulis.findByPk(penulis_id);
        if (!penulis) {
            return res.status(404).json({
                message: "Penulis tidak ditemukan."
            });
        }

        const gambar = req.file ? req.file.filename : null;

        const komik = await Komik.create({
            judul,
            sinopsis,
            tahun_terbit: Number(tahun_terbit),
            gambar,
            penulis_id: Number(penulis_id)
        });

        const parsedGenreIds = parseGenreIds(genre_ids);
        if (parsedGenreIds && parsedGenreIds.length > 0) {
            const genres = await Genre.findAll({
                where: {
                    id: parsedGenreIds
                }
            });

            await komik.setGenre(genres);
        }

        const result = await Komik.findByPk(komik.id, {
            include: [
                {
                    model: Penulis,
                    as: "penulis",
                    attributes: ["id", "nama", "email"]
                },
                {
                    model: Genre,
                    as: "genre",
                    through: {
                        attributes: []
                    }
                }
            ]
        });

        return res.status(201).json({
            message: "Komik berhasil ditambahkan.",
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

async function update(req, res) {
    try {
        const { id } = req.params;
        const {
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id,
            genre_ids
        } = req.body || {};

        const komik = await Komik.findByPk(id);

        if (!komik) {
            return res.status(404).json({
                message: "Komik tidak ditemukan."
            });
        }

        if (penulis_id) {
            const penulis = await Penulis.findByPk(penulis_id);
            if (!penulis) {
                return res.status(404).json({
                    message: "Penulis tidak ditemukan."
                });
            }
        }

        let gambar = komik.gambar;
        if (req.file) {
            if (komik.gambar) {
                const oldPath = path.join("uploads", komik.gambar);
                if (fs.existsSync(oldPath)) {
                    fs.unlinkSync(oldPath);
                }
            }
            gambar = req.file.filename;
        }

        await komik.update({
            judul: judul ?? komik.judul,
            sinopsis: sinopsis ?? komik.sinopsis,
            tahun_terbit: tahun_terbit ? Number(tahun_terbit) : komik.tahun_terbit,
            gambar,
            penulis_id: penulis_id ? Number(penulis_id) : komik.penulis_id
        });

        const parsedGenreIds = parseGenreIds(genre_ids);
        if (parsedGenreIds !== null) {
            const genres = await Genre.findAll({
                where: {
                    id: parsedGenreIds
                }
            });

            await komik.setGenre(genres);
        }

        const result = await Komik.findByPk(id, {
            include: [
                {
                    model: Penulis,
                    as: "penulis",
                    attributes: ["id", "nama", "email"]
                },
                {
                    model: Genre,
                    as: "genre",
                    through: {
                        attributes: []
                    }
                }
            ]
        });

        return res.status(200).json({
            message: "Komik berhasil diperbarui.",
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

async function remove(req, res) {
    try {
        const { id } = req.params;

        const komik = await Komik.findByPk(id);

        if (!komik) {
            return res.status(404).json({
                message: "Komik tidak ditemukan."
            });
        }

        if (komik.gambar) {
            const filePath = path.join("uploads", komik.gambar);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }

        await komik.setGenre([]);
        await komik.destroy();

        return res.status(200).json({
            message: "Komik berhasil dihapus."
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};
