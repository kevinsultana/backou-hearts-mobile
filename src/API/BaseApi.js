import axios from 'axios';

const BaseApi = axios.create({
  baseURL: 'https://gradingbe.unotek.co.id',
  // baseURL: 'https://hearts-packing-be.unotek.co.id',
  headers: {Accept: 'application/json', 'Content-Type': 'application/json'},
});

export default BaseApi;
