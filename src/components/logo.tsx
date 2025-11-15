import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M3 6l9 4 9-4" />
      <path d="M3 18l9-4 9 4" />
      <path d="M3 12l9 4 9-4" />
      <path d="M12 2v20" />
    </svg>
  );
}
