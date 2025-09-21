import axios from 'axios';

const API_URL = "https://curly-journey-69pg45477g4c45xv-8000.app.github.dev/api/v1/analyze";

export async function analyzeSentiment(text) {
  try {
    const res = await axios.post(API_URL, {
      task: "sentiment",
      input_text: text,
      use_external: false
    });
    return res.data;
  } catch (err) {
    throw new Error("Erro na API");
  }
}
