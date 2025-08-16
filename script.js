function convert() {
    const pounds = document.getElementById('pounds').value;
    const kilograms = pounds * 0.45359237; // Conversion factor: 1 pound = 0.45359237 kg
    document.getElementById('result').textContent = kilograms.toFixed(8);
}