export default function Footer() {
  return (
    <footer className="border-t border-black">
      <div className="container py-10 flex flex-col md:flex-row items-center justify-between">
        <div className="text-sm">ARNON PHIMOL</div>
        <div className="text-sm">© {new Date().getFullYear()} — Placeholder copyright</div>
      </div>
    </footer>
  )
}
