export function getLoggedInUser() {
  const user = sessionStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}

export function getUserId() {
  const user = getLoggedInUser();
  return user?.userId || null;
}

export function logout() {
  sessionStorage.removeItem("user");
}
