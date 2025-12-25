export default () => ({
  port: parseInt(process.env.PORT ?? '', 10) || 3000,
  debug: !!(parseInt(process.env.DEBUG ?? '', 10) || 1),
  database: {
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    host: process.env.POSTGRES_HOST,
    port: parseInt(process.env.POSTGRES_PORT ?? '', 10) || 5432,
    name: process.env.POSTGRES_DATABASE,
  },
});
