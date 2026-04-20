// ===== AUTH MANAGEMENT =====

const Auth = {
  getUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
  },

  saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
  },

  getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
  },

  isLoggedIn() {
    return this.getCurrentUser() !== null;
  },

  register(name, email, password) {
    const users = this.getUsers();
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Email sudah terdaftar!' };
    }
    if (password.length < 6) {
      return { success: false, message: 'Password minimal 6 karakter!' };
    }
    const newUser = {
      id: 'u' + Date.now(),
      name,
      email,
      password,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    this.saveUsers(users);
    return { success: true, message: 'Registrasi berhasil!' };
  },

  login(email, password) {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      return { success: false, message: 'Email atau password salah!' };
    }
    const session = { id: user.id, name: user.name, email: user.email };
    localStorage.setItem('currentUser', JSON.stringify(session));
    return { success: true, message: 'Login berhasil!', user: session };
  },

  logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
  },

  requireAuth() {
    if (!this.isLoggedIn()) {
      window.location.href = 'login.html';
      return false;
    }
    return true;
  }
};
