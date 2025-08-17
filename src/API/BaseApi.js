import axios from 'axios';

const BaseApi = axios.create({
  // baseURL: 'https://gradingbe.unotek.co.id', // dev
  // baseURL: 'https://heartsbackend-dev.hinodms.co.id', // training
  baseURL: 'https://heartsbackend.hinodms.co.id', // prod
  headers: {Accept: 'application/json', 'Content-Type': 'application/json'},
});

export default BaseApi;

// export const QrUri = 'https://gradingbe.unotek.co.id'; //dev
// export const QrUri = 'https://hearts-dev.hinodms.co.id'; // training
export const QrUri = 'https://hearts.hinodms.co.id'; // prod
