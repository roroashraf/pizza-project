import Link from "next/link";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";


export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center">
        <img
          src="/pizzas/mainpizzapic.png"
          alt="Pizza"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4">
            Welcome to Bella Crosta 🍕
          </h1>

          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Fresh pizza, fast delivery.
          </p>

          <Link
            href="/menu"
            className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-xl text-lg font-semibold transition"
          >
            View Menu
          </Link>
        </div>
      </section>

      {/* Store Info */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <img
            src="/store.jpg"
            alt="Pizza Store"
            className="rounded-3xl shadow-xl w-full h-400px object-cover"
          />

          <div>
            <h2 className="text-4xl font-bold mb-6">
              About Our Store
            </h2>

            <p className="text-gray-600 mb-4">
              At PizzaStore, we craft every pizza with fresh ingredients,
              premium cheese, and homemade dough prepared daily.
            </p>

            <p className="text-gray-600 mb-4">
              Whether you love classic Margherita, Pepperoni, or specialty
              pizzas, we've got something delicious waiting for you.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="p-4 rounded-2xl shadow">
                <h3 className="font-bold text-2xl">5+</h3>
                <p>Pizza Varieties</p>
              </div>

              <div className="p-4 rounded-2xl shadow">
                <h3 className="font-bold text-2xl">500+</h3>
                <p>Happy Customers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose Us?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow">
              <div className="text-5xl mb-4">🍕</div>
              <h3 className="font-bold text-xl mb-3">
                Fresh Ingredients
              </h3>
              <p className="text-gray-600">
                Only the freshest vegetables, premium cheese, and quality
                meats.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="font-bold text-xl mb-3">
                Fast Delivery
              </h3>
              <p className="text-gray-600">
                Hot pizza delivered quickly right to your doorstep.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow">
              <div className="text-5xl mb-4">❤️</div>
              <h3 className="font-bold text-xl mb-3">
                Loved By Customers
              </h3>
              <p className="text-gray-600">
                Hundreds of satisfied customers enjoy our pizzas every week.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
  <div className="max-w-6xl mx-auto px-6">
    <h2 className="text-4xl font-bold text-center mb-12">
      Contact Us
    </h2>

    <div className="grid md:grid-cols-3 gap-8">
      {/* Opening Hours */}
      <div className="bg-gray-50 p-8 rounded-3xl shadow">
        <div className="text-4xl mb-4">🕒</div>

        <h3 className="text-xl font-bold mb-4">
          Opening Hours
        </h3>

        <p>Monday - Friday - Saturday - Sunday</p>
        <p className="font-semibold mb-3">
          10:00 AM - 11:00 PM
        </p>

       
      </div>

      {/* Phone */}
      <div className="bg-gray-50 p-8 rounded-3xl shadow">
        <div className="text-4xl mb-4">📞</div>

        <h3 className="text-xl font-bold mb-4">
          Phone
        </h3>

        <p className="text-gray-600 mb-2">
          Order & Customer Support
        </p>

        <p className="text-lg font-semibold">
          +20 1031252519
        </p>

        <p className="mt-4 text-gray-600">
          Available during business hours.
        </p>
      </div>

      {/* Social Media */}
      <div className="bg-gray-50 p-8 rounded-3xl shadow">
        <div className="text-4xl mb-4">🌐</div>

        <h3 className="text-xl font-bold mb-4">
          Follow Us
        </h3>

        <div className="space-y-3">
    <a
      href="https://www.facebook.com/profile.php?id=61578231946849"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 text-gray-700 hover:text-red-600 transition"
    >
      <FaFacebook className="text-blue-600 text-xl" />
      Facebook
    </a>

    <a
      href="https://www.instagram.com/bella.crosta.pizza/"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 text-gray-700 hover:text-red-600 transition"
    >
      <FaInstagram className="text-pink-500 text-xl" />
      Instagram
    </a>

    <a
      href="https://www.tiktok.com/@bella.crosta"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 text-gray-700 hover:text-red-600 transition"
    >
      <FaTiktok className="text-black text-xl" />
      TikTok
    </a>
  </div>
      </div>
    </div>
  </div>
</section>

      {/* Footer */}
      <footer className="bg-black text-white py-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-3">
                Bella Crosta 🍕
              </h3>
              <p className="text-gray-400">
                Fresh pizza, fast delivery, unforgettable taste.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Contact</h4>
              <p>📞 +20 1031252519</p>
              
            </div>

            <div>
              <h4 className="font-semibold mb-3">Open Hours</h4>
              <p>Mon - Fri - Sat - Sun: 10AM - 11PM </p>
             
            </div>
          </div>

            <br/>
 {/* Social Media */}
      <div>
        <h4 className="font-semibold mb-3">
          Follow Us
        </h4>

        <div className="flex flex-col gap-3">
  <a
    href="https://www.facebook.com/profile.php?id=61578231946849"
    target="_blank"
    className="flex items-center gap-2 text-gray-400 hover:text-white transition"
  >
    <FaFacebook className="text-blue-500" />
    Facebook
  </a>

  <a
    href="https://www.instagram.com/bella.crosta.pizza/"
    target="_blank"
    className="flex items-center gap-2 text-gray-400 hover:text-white transition"
  >
    <FaInstagram className="text-pink-500" />
    Instagram
  </a>

  <a
    href="https://www.tiktok.com/@bella.crosta"
    target="_blank"
    className="flex items-center gap-2 text-gray-400 hover:text-white transition"
  >
    <FaTiktok className="text-white" />
    TikTok
  </a>
</div>
      </div>

    

          <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-400">
            © 2026 Bella Crosta. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}