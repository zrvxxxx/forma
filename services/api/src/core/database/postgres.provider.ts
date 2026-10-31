import { ConfigService } from "@nestjs/config"
import { Pool } from "pg"

const postgresProvider = {
  provide: 'POSTGRES_POOL',
  useFactory: async (configService: ConfigService) => {
    const pool = new Pool({
      connectionString: configService.get<string>('POSTGRES_CONNECT')
    })

    await pool.query('SELECT NOW()')
    console.log('[POSTGRES_STARTED]')

    return pool
  },
  inject: [ConfigService]
}

export default postgresProvider
