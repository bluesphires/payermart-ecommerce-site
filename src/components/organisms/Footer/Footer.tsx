import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import footerLinks from "@/data/footerLinks"

export function Footer() {
  return (
    <footer className="bg-slate-700 text-black border-t border-black">
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="flex flex-wrap justify-between py-10 gap-y-8">
          <div className="min-w-[200px]">
            <h2 className="heading-sm text-[#fe7f02] mb-3 uppercase">
              Customer services
            </h2>
            <nav className="space-y-2 text-slate-100" aria-label="Customer services navigation">
              {footerLinks.customerServices.map(({ label, path }) => (
                <LocalizedClientLink
                  key={label}
                  href={path}
                  className="block label-md"
                >
                  {label}
                </LocalizedClientLink>
              ))}
            </nav>
          </div>
          <div className="min-w-[200px]">
            <h2 className="heading-sm text-[#fe7f02] mb-3 uppercase">About</h2>
            <nav className="space-y-2 text-slate-100" aria-label="About navigation">
              {footerLinks.about.map(({ label, path }) => (
                <LocalizedClientLink
                  key={label}
                  href={path}
                  className="block label-md"
                >
                  {label}
                </LocalizedClientLink>
              ))}
            </nav>
          </div>
          <div className="min-w-[200px]">
            <h2 className="heading-sm text-[#fe7f02] mb-3 uppercase">Connect</h2>
            <nav className="space-y-2 text-slate-100" aria-label="Social media navigation">
              {footerLinks.connect.map(({ label, path }) => (
                <LocalizedClientLink
                  key={label}
                  href={path}
                  className="block label-md"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                </LocalizedClientLink>
              ))}
            </nav>
          </div>
          <div className="min-w-[100px]">
            <h2 className="heading-sm text-[#fe7f02] mb-3 uppercase">PayerMart</h2>
            <nav className="space-y-2 text-slate-100">
              <p>PayerMart is an innovative online <br/> marketplace platform that connects <br/> buyers and sellers to trade securely.</p>
            </nav>
          </div>
        </div>
        
        <div className="py-6">
          <p className="text-lg text-slate-100 text-center">© 2025 All rights reserved by PayerMart</p>
        </div>
      </div>
    </footer>
  )
}
