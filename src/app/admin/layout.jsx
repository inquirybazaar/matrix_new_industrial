export const metadata = {
  title: "Admin | Matrix",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <div className="admin-root min-h-screen bg-[#eff3f9]">{children}</div>;
}
