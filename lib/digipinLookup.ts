export const cityPinMap: Record<string, string> = {
  Bilaspur: "495001",
  Delhi: "110001",
  Mumbai: "400001",
  Bangalore: "560001",
  Chennai: "600001",
  Kolkata: "700001",
  Hyderabad: "500001",
  Pune: "411001",
  Jaipur: "302001",
  Ahmedabad: "380001",
  Surat: "395001",
  Lucknow: "226001",
  Nagpur: "440001",
  Indore: "452001",
  Bhopal: "462001",
};

export const pinCityMap: Record<string, string> = Object.fromEntries(
  Object.entries(cityPinMap).map(([city, pin]) => [pin, city])
);

export interface DigiPinResult {
  city: string;
  state: string;
  digiPin: string;
  pinCode: string;
  precision: string;
}

export const MOCK_DIGIPIN: DigiPinResult = {
  city: "Bilaspur",
  state: "Chhattisgarh",
  digiPin: "4F8-K5J-L9X",
  pinCode: "495001",
  precision: "10-meter precision",
};

export function validatePin(enteredPin: string, expectedCity: string): {
  isValid: boolean;
  expectedPin: string;
  enteredCity?: string;
  message?: string;
} {
  const expectedPin = cityPinMap[expectedCity];
  if (enteredPin === expectedPin) {
    return { isValid: true, expectedPin };
  }
  const enteredCity = pinCityMap[enteredPin];
  return {
    isValid: false,
    expectedPin,
    enteredCity,
    message: enteredCity
      ? `Aapne ${enteredPin} likha hai jo ${enteredCity} ka hai. ${expectedCity} ka ${expectedPin} hota hai. Sahi karu?`
      : `Yeh PIN code valid nahi lag raha. ${expectedCity} ka PIN ${expectedPin} hai. Sahi karu?`,
  };
}

export function getDigiPin(): Promise<DigiPinResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_DIGIPIN);
    }, 2000);
  });
}
