import { Hono } from 'hono'

const app = new Hono()

app.get('/api/health', (c) => {
  return c.json({
    status: 'ok',
    message: 'StokKu API berjalan dengan baik!',
  })
})

export default app