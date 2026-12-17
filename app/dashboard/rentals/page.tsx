"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

export default function RentalsPage() {
  return (
    <main className="min-h-screen text-white p-8">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-extrabold mb-4">
          🏘 Rentals Hub
        </h1>

        <p className="text-gray-400 text-xl mb-12">
          Explore the prototype rental hub. The featured properties below
          are sample listings for illustration, not verified real vacancies.
        </p>

        {/* USER TYPE */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">

          <Link
            href="/dashboard/landlord"
            className="bg-white/5 border border-white/10 rounded-3xl p-10 hover:border-cyan-400 transition"
          >
            <div className="text-6xl mb-6">🏠</div>

            <h2 className="text-3xl font-bold mb-4">
              I Am A Landlord
            </h2>

            <p className="text-gray-400">
              Preview the planned landlord portal. Listing management and
              applications are not active yet.
            </p>
          </Link>

          <Link
            href="/dashboard/tenant"
            className="bg-white/5 border border-white/10 rounded-3xl p-10 hover:border-cyan-400 transition"
          >
            <div className="text-6xl mb-6">🔑</div>

            <h2 className="text-3xl font-bold mb-4">
              I Am A Tenant
            </h2>

            <p className="text-gray-400">
              Preview the planned tenant portal. Property search and
              applications are not active yet.
            </p>
          </Link>

        </div>

        {/* SAMPLE PROPERTIES */}

        <h2 className="text-4xl font-bold mb-8">
          Sample Properties — Not Live Listings
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1568605114967-8130f3a36994"
              alt="House"
              className="w-full h-60 object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2">
                Mbabane Family Home
              </h3>

              <p className="text-gray-400 mb-4">
                3 Bedrooms • 2 Bathrooms
              </p>

              <p className="text-cyan-400 text-xl font-bold">
                E7,500 / month
              </p>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688"
              alt="Apartment"
              className="w-full h-60 object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2">
                Manzini Apartment
              </h3>

              <p className="text-gray-400 mb-4">
                2 Bedrooms • Modern Design
              </p>

              <p className="text-cyan-400 text-xl font-bold">
                E5,000 / month
              </p>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750"
              alt="Luxury Home"
              className="w-full h-60 object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2">
                Ezulwini Villa
              </h3>

              <p className="text-gray-400 mb-4">
                Luxury • 4 Bedrooms • Pool
              </p>

              <p className="text-cyan-400 text-xl font-bold">
                E12,000 / month
              </p>
            </div>
          </div>

        </div>

      </div>

    </main>
  );
}
