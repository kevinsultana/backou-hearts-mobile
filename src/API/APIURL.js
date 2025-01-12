import axios from 'axios';

const APIURL = axios.create({
  baseURL: 'https://hdcs.hinodms.co.id/restapitest/frontend/web/index.php',
  headers: {'Content-Type': 'application/json', Accept: 'application/json'},
});

export default APIURL;
