import { motion } from 'framer-motion'

export const FloatingWhatsApp = () => {
  return (
    <motion.a
      href="https://wa.me/254798480715?text=Hi%20Amos,%20I'd%20like%20to%20start%20a%20project!"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#0F9E99] text-white shadow-lg shadow-[#0F9E99]/25 transition-transform hover:bg-[#0d8a85]"
      animate={{ y: [0, -10, 0] }}
      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      aria-label="Contact on WhatsApp"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-8 w-8"
      >
        <path
          fillRule="evenodd"
          d="M12 2C6.48 2 2 6.48 2 12c0 1.76.46 3.4 1.25 4.84L2 22l5.31-1.19A9.944 9.944 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm5.06 13.91c-.24.68-1.42 1.28-2.02 1.34-.56.06-1.25.13-3.76-.9-3.02-1.24-4.98-4.36-5.13-4.57-.15-.2-1.23-1.63-1.23-3.11 0-1.48.77-2.2 1.05-2.5.26-.27.56-.34.75-.34.19 0 .38 0 .54.01.17.01.39-.06.61.47.23.54.79 1.93.86 2.07.07.13.11.29.02.48-.09.19-.13.31-.26.46-.13.15-.28.32-.39.45-.13.15-.28.32-.12.59.15.26.68 1.13 1.48 1.84.99.88 1.83 1.15 2.1 1.28.26.13.41.11.56-.06.15-.17.65-.75.82-1.01.17-.26.34-.22.58-.13.24.09 1.54.73 1.8.86.26.13.43.22.49.34.06.13.06.75-.18 1.43z"
          clipRule="evenodd"
        />
      </svg>
    </motion.a>
  )
}
