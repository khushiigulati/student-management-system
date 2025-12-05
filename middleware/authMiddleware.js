// exports.isLoggedIn = (req, res, next) => {
//   if (req.session.user) return next();
//   res.redirect('/login');
// };

// exports.isRole = (role) => {
//   return (req, res, next) => {
//     if (req.session.user && req.session.user.role === role) return next();
//     res.status(403).send('Access Denied');
//   };
// };


// Middleware to check if user is logged in
exports.isLoggedIn = (req, res, next) => {
  if (req.session && req.session.user) {
    return next();
  }
  console.log('Access denied: User not logged in');
  res.redirect('/login');
};

// Middleware to check if user has the required role
// exports.isRole = (role) => {
//   return (req, res, next) => {
//     if (req.session && req.session.user && req.session.user.role === role) {
//       return next();
//     }
//     console.log(`Access denied: User lacks role '${role}'`);
//     res.status(403).send('Access Denied');
//   };
// };


// exports.isRole = (role) => {
//   return (req, res, next) => {
//     const userRole = req.session?.user?.role;
//     console.log(`User role: ${userRole}, Required role: ${role}`);
//     if (userRole === role) return next();
//     res.status(403).send(`Access Denied: User lacks role '${role}'`);
//   };
// };



exports.isRole = (...roles) => {
  return (req, res, next) => {
    const userRole = req.session?.user?.role;
    console.log(`User role: ${userRole}, Required roles: ${roles}`);
    if (roles.includes(userRole)) return next();
    res.status(403).send(`Access Denied: User lacks required role`);
  };
};