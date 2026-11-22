import { createHash } from "node:crypto"
import bcrypt from "bcrypt"
import { NextResponse } from "next/server"
import pool from "@/db/db"
import {
  createAdminSessionToken,
  setAdminSessionCookie,
} from "@/lib/admin-auth"

function passwordDigest(password) {
  return createHash("sha256").update(password, "utf8").digest("hex")
}

async function ensureAdminUsersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      username VARCHAR(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      role ENUM('admin', 'user') NOT NULL DEFAULT 'user',
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      UNIQUE KEY uq_admin_users_username (username),
      KEY idx_admin_users_role (role)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `)
}

async function bootstrapAdminIfNeeded() {
  const [admins] = await pool.query(
    "SELECT id FROM admin_users WHERE role = 'admin' LIMIT 1"
  )

  if (admins.length) {
    return true
  }

  const username = process.env.ADMIN_USERNAME
  const password = process.env.ADMIN_PASSWORD
  if (!username || !password || username.length > 191) {
    return false
  }

  const passwordHash = await bcrypt.hash(passwordDigest(password), 12)
  await pool.query(
    `INSERT INTO admin_users (username, password_hash, role)
     VALUES (?, ?, 'admin')
     ON DUPLICATE KEY UPDATE id = id`,
    [username, passwordHash]
  )

  const [createdAdmins] = await pool.query(
    "SELECT id FROM admin_users WHERE role = 'admin' LIMIT 1"
  )
  return createdAdmins.length > 0
}

export async function POST(request) {
  if (!process.env.SECRET_KEY) {
    return NextResponse.json(
      { message: "Admin session signing is not configured on the server." },
      { status: 503 }
    )
  }

  let credentials
  try {
    credentials = await request.json()
  } catch {
    return NextResponse.json({ message: "Invalid login request." }, { status: 400 })
  }

  if (
    !credentials ||
    typeof credentials !== "object" ||
    Array.isArray(credentials) ||
    typeof credentials.username !== "string" ||
    typeof credentials.password !== "string" ||
    credentials.username.length > 191 ||
    credentials.password.length > 256
  ) {
    return NextResponse.json({ message: "Invalid login request." }, { status: 400 })
  }

  await ensureAdminUsersTable()
  const hasAdmin = await bootstrapAdminIfNeeded()

  if (!hasAdmin) {
    return NextResponse.json(
      {
        message:
          "No admin account exists. Configure ADMIN_USERNAME and ADMIN_PASSWORD to create the first admin.",
      },
      { status: 503 }
    )
  }

  const [users] = await pool.query(
    `SELECT id, username, password_hash, role
     FROM admin_users
     WHERE username = ?
     LIMIT 1`,
    [credentials.username]
  )
  const user = users[0]
  const passwordMatches = user
    ? await bcrypt.compare(passwordDigest(credentials.password), user.password_hash)
    : false

  if (!user || user.role !== "admin" || !passwordMatches) {
    return NextResponse.json(
      { message: "Incorrect username or password." },
      { status: 401 }
    )
  }

  const sessionToken = createAdminSessionToken(user.username)
  const response = NextResponse.json({ authenticated: true })
  setAdminSessionCookie(response, sessionToken)
  return response
}
