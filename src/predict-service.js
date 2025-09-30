const tf = require('@tensorflow/tfjs-node');
const path = require('path');
const metadata = require('../model/metadata.json');

class PredictService {
    async predictImage(photo) {
        // membuat model path ke file model TensorFlow.js
        const modelPath = `file://${path.resolve(__dirname, '..', 'model', 'model.json')}`;
        // memuat model dari file model.json
        const model = await tf.loadLayersModel(modelPath);

        // proses input gambar
        // 1. decode file gambar
        // 2. ubah ukuran menjadi [224, 224] pixel
        // 3. tambahkan dimensi batch (convert ke bentuk tensor [1, 224, 224, 3]
        // 4. konversi ke tipe float
        )
    }
}

module.exports = PredictService;