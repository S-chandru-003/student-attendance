import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Add response interceptor for better error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const authService = {
  login: (username, password, role) => api.post('/auth/login', { username, password, role }),
};

export const adminService = {
  testConnection: () => axios.get('http://127.0.0.1:8080/api/admin/users'),
  createUser: (user) => api.post('/admin/users', user),
  getAllUsers: () => api.get('/admin/users'),
  getTeachers: () => api.get('/admin/teachers'),
  getStudents: () => api.get('/admin/students'),
  getUserById: (id) => api.get(`/admin/users/${id}`),
  updateUser: (id, user) => api.put(`/admin/users/${id}`, user),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  createClass: (name, subject, teacherId) => api.post('/admin/classes', null, {
    params: { name, subject, teacherId }
  }),
  getAllClasses: () => api.get('/admin/classes'),
  assignStudent: (classId, studentId) => api.post(`/admin/classes/${classId}/students/${studentId}`),
  removeStudent: (classId, studentId) => api.delete(`/admin/classes/${classId}/students/${studentId}`),
};

export const teacherService = {
  getTeacherClasses: (teacherId) => api.get(`/teacher/${teacherId}/classes`),
  markAttendance: (studentId, classId, date, present) => api.post('/teacher/attendance', null, {
    params: { studentId, classId, date, present }
  }),
  addGrade: (studentId, classId, examType, marks, maxMarks) => api.post('/teacher/grades', null, {
    params: { studentId, classId, examType, marks, maxMarks }
  }),
  getClassStudents: (classId) => api.get(`/teacher/class/${classId}/students`),
  getClassAttendance: (classId) => api.get(`/teacher/class/${classId}/attendance`),
  getClassAttendanceByDate: (classId, date) => api.get(`/teacher/class/${classId}/attendance/${date}`),
  getClassGrades: (classId) => api.get(`/teacher/class/${classId}/grades`),
  updateGrade: (gradeId, examType, marks, maxMarks) => api.put(`/teacher/grades/${gradeId}`, null, {
    params: { examType, marks, maxMarks }
  }),
  deleteGrade: (gradeId) => api.delete(`/teacher/grades/${gradeId}`),
};

export const studentService = {
  getStudentClasses: (studentId) => api.get(`/student/${studentId}/classes`),
  getStudentAttendance: (studentId) => api.get(`/student/${studentId}/attendance`),
  getStudentGrades: (studentId) => api.get(`/student/${studentId}/grades`),
  getStudentClassGrades: (studentId, classId) => api.get(`/student/${studentId}/class/${classId}/grades`),
};