import sql from "mssql";

const config = {
  user: "sa",
  password: "Phong@Password123",                // thay bằng mật khẩu bạn đặt
  server: "LAPTOP-KBABTK5N\\SQLEXPRESS",
  database: "QL_THUVIEN",
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

let pool;

export async function getConnection() {
  if (!pool) {
    pool = await sql.connect(config);
    console.log("✅ SQL Server Connected (SQL Auth)");
  }
  return pool;
}

export { sql };
