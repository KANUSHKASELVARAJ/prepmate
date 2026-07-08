function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#020617]">

      <div className="flex flex-col items-center justify-between gap-3 px-8 py-5 text-sm text-gray-400 md:flex-row">

        <p>
          © {new Date().getFullYear()} PREPMATE. All rights reserved.
        </p>

        <p>
          Built with ❤️ using MERN Stack
        </p>

      </div>

    </footer>
  );
}

export default Footer;