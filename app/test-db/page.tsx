import { neon } from '@neondatabase/serverless';

export default async function TestDBPage() {
  try {
    const sql = neon(process.env.DATABASE_URL!);
    const result = await sql`SELECT NOW() as current_time`;
    
    // Konversi Date ke string
    const timeString = result[0].current_time.toString();
    
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-green-600">✅ Database Connected!</h1>
        <p className="mt-4">Server time: {timeString}</p>
      </div>
    );
  } catch (error) {
    console.error('Database error:', error);
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-red-600">❌ Database Error</h1>
        <pre className="mt-4 p-4 bg-red-50 rounded overflow-auto">
          {String(error)}
        </pre>
      </div>
    );
  }
}