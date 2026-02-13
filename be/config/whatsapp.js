import axios from "axios";

export const sendWhatsapp = async (target, message) => {
  try {
    await axios.post(
      "https://api.fonnte.com/send",
      { target, message },
      {
        headers: {
          Authorization: process.env.FONNTE_TOKEN,
        },
      }
    );
  } catch (err) {
    console.error("WA ERROR:", err.response?.data || err.message);
  }
};
