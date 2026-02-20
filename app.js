function login(user) {
  if (user.type === "student") {
    return "Student Area";
  }

  if(user.type === "admin") {
    return "Admin Area";
  }

  return "Access Blocked";
}
module.exports = login;
