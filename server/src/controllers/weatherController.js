const axios = require('axios');
const xml2js = require('xml2js');

exports.getBatamWeather = async (req, res) => {
    try {
        // Mengambil data XML cuaca resmi dari BMKG untuk Kepulauan Riau
        const response = await axios.get('https://data.bmkg.go.id/DataMKG/MEWS/DigitalForecast/DigitalForecast-KepulauanRiau.xml');

        xml2js.parseString(response.data, (err, result) => {
            if (err) throw err;

            // Memfilter area spesifik Kota Batam
            const areas = result.data.forecast[0].area;
            const batamData = areas.find(area => area.$.description === 'Batam');

            // Ekstraksi parameter suhu (t), kelembapan (hu), dan parameter cuaca lainnya
            const temperatureParams = batamData.parameter.find(p => p.$.id === 't');
            const currentTemp = temperatureParams.timerange[0].value[0]._;

            res.status(200).json({
                success: true,
                location: 'Batam',
                temp: currentTemp,
                unit: 'Celsius'
            });
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Gagal mengambil data BMKG", error: error.message });
    }
};