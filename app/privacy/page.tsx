import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy · Island Passport",
  description: "What Island Passport keeps, and which services your browser talks to.",
};

export default function Privacy() {
  return (
    <main className="notice">
      <Link className="btn btn--primary" href="/">
        Back to the map
      </Link>
      <h1>Privacy</h1>
      <p className="notice__date">Last updated 26 December 2026</p>
      <p>Island Passport is a small demo. There is no account, no form, no advertising and no visitor tracking.</p>
      <h2>What stays on your device</h2>
      <p>
        The stamps you collect, and when you collected them, are saved in your own browser so your passport is still
        there next time. They are never sent to us. Clear this site&apos;s data in your browser to remove them.
      </p>
      <h2>Services your browser talks to</h2>
      <ul>
        <li>Vercel hosts the site.</li>
        <li>OpenFreeMap sends the map. It can see which part of the map you look at.</li>
        <li>Wikimedia Commons sends the place photos.</li>
      </ul>
      <p>
        Like any website, each of them receives your IP address and browser details when it sends you a page, a map or
        a photo, and keeps its own logs under its own policy.
      </p>
      <h2>Your location</h2>
      <p>The app never asks for your location. Flying to a pin only moves the map.</p>
      <h2>Questions</h2>
      <p>Open an issue on the project&apos;s page. Issues are public, so leave out anything private.</p>
      <a className="btn btn--primary" href="https://github.com/samjohny4u/island-passport-demo/issues">
        Ask on GitHub
      </a>
    </main>
  );
}
