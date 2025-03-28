import axios from 'axios';

const BaseApi = axios.create({
  baseURL: 'https://gradingbe.unotek.co.id', // dev
  // baseURL: 'https://heartsbackend-dev.hinodms.co.id', // prod
  headers: {Accept: 'application/json', 'Content-Type': 'application/json'},
});

export default BaseApi;
