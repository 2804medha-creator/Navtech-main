// riskScoreEngine.js
// Real-Time Risk Score Engine

/**
 * Calculates risk score based on location, time, crime history, lighting, and crowd density.
 * @param {Object} params - Input parameters
 * @param {number} params.latitude
 * @param {number} params.longitude
 * @param {Date} params.time
 * @param {number} [params.lightingLevel] - 0 (dark) to 1 (bright)
 * @param {number} [params.crowdDensity] - 0 (empty) to 1 (crowded)
 * @returns {Promise<number>} Risk score (0-100)
 */
async function calculateRiskScore({ latitude, longitude, time, lightingLevel = 0.5, crowdDensity = 0.5 }) {
  // 1. Time risk
  const hour = time.getHours();
  const isLateNight = hour >= 22 || hour < 6;
  const timeRisk = isLateNight ? 0.3 : 0.1;

  // 2. Crime history risk (placeholder)
  const crimeRisk = await getCrimeHistoryRisk(latitude, longitude);

  // 3. Lighting risk
  const lightingRisk = 1 - lightingLevel; // darker = higher risk

  // 4. Crowd density risk
  const crowdRisk = 1 - crowdDensity; // emptier = higher risk

  // Weighted sum
  const riskScore = (
    timeRisk * 30 +
    crimeRisk * 40 +
    lightingRisk * 15 +
    crowdRisk * 15
  );

  return Math.round(Math.min(100, Math.max(0, riskScore)));
}

// Placeholder: Fetch crime history risk (0-1)
async function getCrimeHistoryRisk(lat, lng) {
  // TODO: Integrate real API
  // For now, random risk
  return Math.random();
}

export { calculateRiskScore };
