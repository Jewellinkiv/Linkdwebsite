import Account from "./Account";
export const metadata = {
  title: "Your Linkd account",
  robots: { index: false, follow: false },
};
export default function AccountPage() {
  return <Account />;
}
