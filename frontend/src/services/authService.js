import axios from 'axios';
import httpStatus from 'http-status';

const client=axios.create({
  baseURL: 'http://localhost:8000/api/v1/users'
});

export async function registerUser(name, username, password) {
  const response=await client.post('/register', {
    name, username, password
  });
return response.status===httpStatus.CREATED ? response.data.message : undefined;
}

export async function loginUser(username, password) {
  const response=await client.post('/login', {
    username, password
  });
if (response.status===httpStatus.OK) localStorage.setItem('token', response.data.token);
}

export async function getMeetingHistory() {
  const response=await client.post('/get_all_activity', {
    token: localStorage.getItem('token')
  });
return response.data;
}

export function addMeetingToHistory(meetingCode) {
  return client.post('/add_to_activity', {
    token: localStorage.getItem('token'), meeting_code: meetingCode
  });
}