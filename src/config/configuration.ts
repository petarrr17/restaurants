const config = () => ({
  MONGODB_URI: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  accessExpiration: process.env.ACCESS_EXPIRATION,
  refreshExpiration: process.env.REFRESH_EXPIRATION,
  hashSecret: process.env.HASH_SECRET,
});

export type Config = ReturnType<typeof config>;

export default config;
