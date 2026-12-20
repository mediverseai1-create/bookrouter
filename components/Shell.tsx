import Header from "./Header";
import Footer from "./Footer";
export default function Shell({ children }: { children: React.ReactNode }) {
  return (<><div className="pt-3"><Header /></div><main className="flex-1">{children}</main><Footer /></>);
}
