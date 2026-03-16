export const HasPermission = ({ user, permission, children }) => {
  if (!user?.role?.permissions?.[permission]) return null;
  return children;
};
