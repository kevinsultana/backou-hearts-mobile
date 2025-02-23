import axios from 'axios';

const BaseApi = axios.create({
  baseURL: 'https://gradingbe.unotek.co.id',
  headers: {Accept: 'application/json', 'Content-Type': 'application/json'},
});

export default BaseApi;
