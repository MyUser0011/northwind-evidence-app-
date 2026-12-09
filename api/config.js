module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    seat_limit: process.env.NORTHWIND_SEAT_LIMIT || null,
    sso_enabled: process.env.NORTHWIND_SSO_ENABLED || null,
    plan: process.env.NORTHWIND_PLAN || null,
    vercel_env: process.env.VERCEL_ENV || null
  });
};
