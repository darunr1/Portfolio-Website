"use client";
export function PrintButton() {
  return <button className="action-link" onClick={() => window.print()}>Print / Save as PDF</button>;
}
