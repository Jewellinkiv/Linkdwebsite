import Link from "next/link";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import TrialForm from "../components/trial/TrialForm";
export const metadata = {
  title: "Linkd POS Login",
  description: "Sign in to your Linkd demo account or your live jewelry store.",
  robots: { index: false, follow: false },
};
export default function LoginPage() {
  return <main className="premier-page trial-layout">
    <SiteHeader />
    <div className="trial-content trial-columns">
      <div className="trial-copy">
        <p className="eyebrow">Your Linkd account</p>
        <h1>Pick up where you left off.</h1>
        <p>Sign in to your demo account to continue your trial or manage your subscription.</p>
        <div className="trial-steps">
          <p><strong>Already using Linkd in your store?</strong><span>Your live POS keeps its existing sign-in.</span></p>
          <a className="button button-secondary" href="https://pos.linkd.com/login">Sign in to Linkd POS</a>
          <p><strong>Already use JewelLink?</strong><span>Use JewelLink sign-in to open your linked store. Your existing access and subscription stay with that store.</span></p>
          <a className="button button-secondary" href="https://pos.linkd.com/login?via=jewellink">Continue with JewelLink</a>
          <p className="trial-fine">If your company has not connected Linkd yet, contact your administrator or <a href="mailto:support@jewellink.com">support</a> to connect the existing company before starting a separate trial.</p>
        </div>
        <p>New to Linkd? <Link className="trial-text-link" href="/start">Start your 3-day free trial</Link>.</p>
      </div>
      <TrialForm mode="signin" />
    </div>
    <SiteFooter />
  </main>;
}
