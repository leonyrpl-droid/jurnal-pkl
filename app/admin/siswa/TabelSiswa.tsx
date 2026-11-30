"use client";

import { useState } from "react";
import EditSiswaForm from "./EditSiswaForm";
import HapusSiswaButton from "./HapusSiswaButton";

type Siswa = {
  id: number;
  nama: string;
  kelas: string;
  tempat_pkl: string;
  pembimbing: string;
  kode: string;
};

export default function TabelSiswa({ dataSiswa }: { dataSiswa: Siswa[] }) {
  const [pencarian, setPencarian] = useState("");

  const siswaDitemukan = dataSiswa.filter((siswa) => {
    const kataKunci = pencarian.toLowerCase().trim();

    return (
      siswa.nama.toLowerCase().includes(kataKunci) ||
      siswa.kelas.toLowerCase().includes(kataKunci) ||
      siswa.tempat_pkl.toLowerCase().includes(kataKunci) ||
      siswa.kode.toLowerCase().includes(kataKunci)
    );
  });

  return (
    <div>
      <div className="mb-5">
        <input
          type="text"
          value={pencarian}
          onChange={(e) => setPencarian(e.target.value)}
          placeholder="Cari nama, kelas, tempat PKL, atau kode siswa..."
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-blue-50 text-gray-700">
            <tr>
              <th className="px-5 py-4">No.</th>
              <th className="px-5 py-4">Nama Siswa</th>
              <th className="px-5 py-4">Kelas</th>
              <th className="px-5 py-4">Tempat PKL</th>
              <th className="px-5 py-4">Kode Siswa</th>
              <th className="px-5 py-4">Aksi</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {siswaDitemukan.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-8 text-center text-gray-500">
                  Siswa tidak ditemukan.
                </td>
              </tr>
            ) : (
              siswaDitemukan.map((siswa, index) => (
                <tr key={siswa.id} className="transition hover:bg-gray-50">
                  <td className="px-5 py-4">{index + 1}</td>

                  <td className="px-5 py-4 font-semibold text-gray-800">
                    {siswa.nama}
                  </td>

                  <td className="px-5 py-4">{siswa.kelas}</td>

                  <td className="px-5 py-4">{siswa.tempat_pkl}</td>

                  <td className="px-5 py-4 font-medium text-blue-700">
                    {siswa.kode}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <EditSiswaForm siswa={siswa} />
                      <HapusSiswaButton id={siswa.id} nama={siswa.nama} />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-sm text-gray-500">
        Menampilkan {siswaDitemukan.length} dari {dataSiswa.length} siswa.
      </p>
    </div>
  );
}
