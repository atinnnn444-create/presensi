import { useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { Html5QrcodeScanner } from "html5-qrcode";
import GuruLayout from "../../components/layout/GuruLayout";

export default function PresensiScan() {
  const { id_jadwal } = useParams();

  useEffect(() => {
    const scanner = new Html5QrcodeScanner("reader", {
      fps: 10,
      qrbox: 250,
    });

    scanner.render(async (decodedText) => {
      try {
        await axios.post("http://localhost:5000/api/presensi/scan", {
          id_jadwal,
          id_siswa: decodedText,
        });

        toast.success("Presensi berhasil");
      } catch (err) {
        toast.error("Scan gagal");
      }
    });

    return () => scanner.clear();
  }, []);

  return (
    <GuruLayout>
      <h1 className="text-xl font-semibold mb-4">Scan Presensi</h1>
      <div id="reader" />
    </GuruLayout>
  );
}
