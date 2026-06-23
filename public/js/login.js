import axios from 'axios';
import { showAlert } from './alert';

export const login = async (email, password) => {
  try {
    const response = await axios.post(
      'http://127.0.0.1:3000/api/v1/users/login',
      {
        email,
        password
      }
    );

    if (response.data.status === 'success') {
      showAlert('success', 'Logged in successfully!');
      window.setTimeout(() => {
        location.assign('/');
      }, 1000);
    }
  } catch (err) {
    showAlert('error', err.response.data.message);
  }
};

export const logout = async () => {
  try {
    const res = await axios.get('http://127.0.0.1:3000/api/v1/users/logout');
    if (res.data.status === 'success') location.assign('/');
  } catch (err) {
    console.log(err.response);
    showAlert('error', 'Error logging out! Try again.');
  }
};

// export const login = async (email, password) => {
//   try {
//     const response = await axios({
//       method: 'POST',
//       url: 'http://127.0.0.1:3000/api/v1/users/login',
//       data: { email, password }
//     });

//     if (response.data.status === 'success') {
//       alert('Logged in successfully!');
//       window.setTimeout(() => {
//         location.assign('/');
//       }, 1000);
//     }
//   } catch (err) {
//     alert(err.response.data.message);
//   }
// };

// const login = async (email, password) => {
//   console.log(email, password);
//   try {
//     const res = await fetch('http://127.0.0.1:3000/api/v1/users/login', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json'
//       },
//       body: JSON.stringify({ email, password })
//     });

//     const data = await res.json();

//     // اضافه کردن این شرط برای خطاهای HTTP
//     if (!res.ok) {
//       // اینجا 401 و هر خطای دیگه رو مدیریت کن
//       throw new Error(data.message || `Error ${res.status}: ${res.statusText}`);
//     }

//     if (data.status === 'success') {
//       alert('Logged in successfully!');
//       window.setTimeout(() => {
//         location.assign('/');
//       }, 1000);
//     }
//   } catch (err) {
//     console.log(err);
//     alert(err.message || err); // پیام خطا رو نشون بده
//   }
// };
