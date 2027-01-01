/** Biểu tượng chính thức lấy từ gói simple-icons. */
export default function Icon({ icon }: { icon: { path: string } }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
      <path d={icon.path} />
    </svg>
  );
}
