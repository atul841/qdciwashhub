// components/HasPermission.jsx
export const HasPermission = ({ user, permission, children }) => {
  const value = permission.split(".").reduce((acc, key) => acc?.[key], user?.role?.permissions);
  if (!value) return null;
  return children;
};  


   


