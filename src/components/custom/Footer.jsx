import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-20">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1 */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">R</span>
              </div>
              <span className="text-xl font-bold">ReviewHub</span>
            </div>
            <p className="text-gray-600">
              The world's most trusted review platform.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-600 hover:text-green-600">About us</Link></li>
              <li><Link href="/press" className="text-gray-600 hover:text-green-600">Press</Link></li>
              <li><Link href="/careers" className="text-gray-600 hover:text-green-600">Careers</Link></li>
              <li><Link href="/contact" className="text-gray-600 hover:text-green-600">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><Link href="/terms" className="text-gray-600 hover:text-green-600">Terms of Use</Link></li>
              <li><Link href="/privacy" className="text-gray-600 hover:text-green-600">Privacy Policy</Link></li>
              <li><Link href="/cookies" className="text-gray-600 hover:text-green-600">Cookie Policy</Link></li>
              <li><Link href="/guidelines" className="text-gray-600 hover:text-green-600">Guidelines</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">Business</h3>
            <ul className="space-y-2">
              <li><Link href="/business" className="text-gray-600 hover:text-green-600">Business Solutions</Link></li>
              <li><Link href="/claim" className="text-gray-600 hover:text-green-600">Claim your listing</Link></li>
              <li><Link href="/advertise" className="text-gray-600 hover:text-green-600">Advertise with us</Link></li>
              <li><Link href="/enterprise" className="text-gray-600 hover:text-green-600">Enterprise</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-gray-600">
          <p>© {new Date().getFullYear()} ReviewHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}