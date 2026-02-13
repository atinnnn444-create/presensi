import { useRef, useState } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";
import axios from "axios";
import { toast } from "react-toastify";
import GuruLayout from "../../components/layout/GuruLayout";

export default function ScanQRUpload() {
  const fileInputRef = useRef(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUploadQR = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    setResult("");

    const reader = new BrowserMultiFormatReader();

    try {
      const imageUrl = URL.createObjectURL(file);
      const res = await reader.decodeFromImageUrl(imageUrl);

      setResult(res.getText());
      toast.success("QR Code berhasil dibaca");

      // 🔥 OPTIONAL: kirim ke backend
      await axios.post("http://192.168.1.10:5000/api/scan", {
        qrData: res.getText(),
      });

      toast.success("Presensi berhasil");
    } catch (err) {
      console.error(err);
      toast.error("QR Code tidak valid / tidak terbaca");
    } finally {
      setLoading(false);
    }
  };

  return (
    <GuruLayout>
      <div className="p-6 max-w-xl mx-auto">
        <h1 className="text-xl font-bold mb-4">
          Test QR Code (Upload Gambar)
        </h1>

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleUploadQR}
          className="mb-4"
        />

        {loading && <p>Memproses QR Code...</p>}

        {result && (
          <div className="mt-4 p-3 bg-gray-100 rounded">
            <p className="font-semibold">Isi QR:</p>
            <p className="break-all text-sm">{result}</p>
          </div>
        )}
      </div>
    </GuruLayout>
  );
}
