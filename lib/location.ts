"use server";

export const getLocationFromPostal = async (postalCode: string) => {
  try {
    const query = await fetch(`https://api.zippopotam.us/us/${postalCode}`);
    const response = await query.json();
    const lat = parseFloat(response.places[0].latitude);
    const lon = parseFloat(response.places[0].longitude);
    return { lat, lon };
  } catch (error) {
    console.log(error);
  }
};

export const getDistanceFromProvider = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
  units: string = "mile"
) => {
  if (!lat1 || !lat2 || !lon1 || !lon2) {
    return false;
  }
  const distance = getDistanceFromLatLon(lat1, lon1, lat2, lon2, units);
  const distanceFixed = parseFloat(distance.toFixed(1));
  return `${distanceFixed} ${units}(s) from provider.`;
};

function getDistanceFromLatLon(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
  units: string = "mile"
) {
  const radiusKm = 6371; // Radius of the earth in km
  const radiusMiles = 3958.8; // Radius of the earth in mi
  const radius = units === "k" ? radiusKm : radiusMiles;
  const dLat = deg2rad(lat2 - lat1); // deg2rad below
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return radius * c;
}

function deg2rad(deg: number) {
  return deg * (Math.PI / 180);
}
