import { connection } from "next/server";

// Dynamic: bookings change all day, so read the database on every request.
// Static would keep showing the bookings from the last build.​
export default async function BookingsPage() {​
  await connection();
  const bookings = await getBookings();​

  return (​
    <>
      <h1 className="text-4xl font-bold tracking-tight">Bookings</h1>​
      {bookings.length === 0 ? (​
        <p className="mt-6">No bookings yet.</p>​
      ) : (​
        <div className="mt-6 overflow-x-auto">​
          <table className="w-full text-left">​
            <caption className="text-left">All bookings, soonest first</caption>​
            <thead>​
              <tr><th scope="col">Resource</th><th scope="col">Building</th><th scope="col">When</th></tr>​
            </thead>​
            <tbody>​
              {bookings.map((b) => (​
                <tr key={b.id}>​
                  <td><Link href={`/resources/${b.resource.slug}`} className="underline">{b.resource.name}</Link></td>​
                  <td>{b.resource.building.name}</td>​
                  <td>{formatSlot(b.startsAt, b.endsAt)}</td>​
                  <td>​
                    <Link href={`/bookings/${b.id}`}>​
                      {formatSlot(b.startsAt, b.endsAt)}​
                    </Link>​
                  </td>​
                </tr>​
              ))}​
            </tbody>​
          </table>​
        </div>
      )}​
    </>
  );​
}