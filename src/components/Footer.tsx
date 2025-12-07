import { footerContacts, footerLinksButtons, footerProducts, footerWebsite } from "@/constants";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-white mx-6 lg:mx-auto max-w-7xl font-outfit">
      <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-slate-500/30 text-slate-500">
        <div className="flex flex-col gap-2">
          <Link href="/">
            <h1 className="text-4xl font-semibold text-green-600">
              go<span className="text-slate-700">cart</span>.
            </h1>
          </Link>
          <p className="max-w-[410px] mt-6 text-sm">
            Welcome to gocart, your ultimate destination for the latest and
            smartest gadgets. From smartphones and smartwatches to essential
            accessories, we bring you the best in innovation — all in one place.
          </p>
          <div className="flex items-center gap-3 mt-5">
            {footerLinksButtons.map(({ icon: Icon, href }) => (
              <Link
                className="flex items-center justify-center w-10 h-10 bg-slate-100 hover:scale-105 hover:border border-slate-300 transition rounded-full"
                href={href}
                key={href}
              >
                <Icon width={20} height={20} />
              </Link>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap justify-between w-full md:w-[45%] gap-5 text-sm">
          <div>
            <h3 className="font-medium text-slate-700 md:mb-5 mb-3">
              PRODUCTS
            </h3>
            <ul className="space-y-2.5">
              {footerProducts.map((product) => (
                <li key={product} className="flex items-center gap-2">
                  <Link className="hover:underline transition" href={"/"}>
                    {product}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-medium text-slate-700 md:mb-5 mb-3">
              WEBSITE?
            </h3>
            <ul className="space-y-2.5">
              {footerWebsite.map((website) => (
                <li key={website} className="flex items-center gap-2">
                  <Link className="hover:underline transition" href={"/"}>
                    {website}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-medium text-slate-700 md:mb-5 mb-3">
              CONTACT
            </h3>
            <ul className="space-y-2.5">
              {footerContacts.map(({icon:Icon, info}) => (
                <li key={info} className="flex items-center gap-2">
                  <Icon width={16} height={16} />
                  <Link className="hover:underline transition" href={"/"}>
                    {info}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <hr className="w-[1px]" />
      <p className="py-4 text-sm text-slate-500">
        Copyright 2025 © gocart All Right Reserved.
      </p>
    </footer>
  );
};

export default Footer;
