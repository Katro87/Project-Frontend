export default function Support() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Support</h1>
      <div className="space-y-4">
        <div className="border p-4 rounded">
          <h3 className="font-bold mb-2">How to use:</h3>
          <p>1. Sign up to create account in database</p>
          <p>2. Login with your credentials</p>
          <p>3. Write reviews that save to PostgreSQL</p>
          <p>4. See all reviews on homepage</p>
        </div>
        
        <div className="border p-4 rounded">
          <h3 className="font-bold mb-2">Database Information:</h3>
          <p>• All data stored in PostgreSQL</p>
          <p>• Users table for accounts</p>
          <p>• Reviews table for customer reviews</p>
        </div>
      </div>
    </div>
  );
}