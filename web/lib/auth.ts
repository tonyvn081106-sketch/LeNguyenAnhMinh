export const authService = {
  getUsers: () => {
    const users = localStorage.getItem("all_users");
    return users ? JSON.parse(users) : [];
  },

  register: (data: any) => {
    const users = authService.getUsers();
    users.push(data);
    localStorage.setItem("all_users", JSON.stringify(users));
  },

  login: (data: any) => {
    const users = authService.getUsers();
    const user = users.find((u: any) => u.email === data.email && u.password === data.password);
    if (user) {
      localStorage.setItem("is_logged_in", "true");
      localStorage.setItem("current_user_email", data.email);
      return { success: true };
    }
    return { success: false, message: "Sai email hoặc mật khẩu!" };
  },

  resetPassword: (email: string, newPassword: string) => {
    const users = authService.getUsers();
    const index = users.findIndex((u: any) => u.email === email);
    if (index !== -1) {
      users[index].password = newPassword;
      localStorage.setItem("all_users", JSON.stringify(users));
      return { success: true };
    }
    return { success: false, message: "Email không tồn tại!" };
  }
};