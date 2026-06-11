import "dotenv/config";
import { Pool } from "pg";
import { createCorsair } from "corsair";
import { github } from "@corsair-dev/github";
import { gmail } from "@corsair-dev/gmail"
import { slack } from "@corsair-dev/slack"

const db = new Pool({ connectionString: process.env.DATABASE_URL });

export const corsair = createCorsair({
  plugins: [github() ,gmail() , slack()],
  database: db,
  kek: process.env.CORSAIR_KEK!,
  multiTenancy: false,
});


