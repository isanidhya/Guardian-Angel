import type { SVGProps } from "react";

export function GuardianAngelLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12,2 C12,2 14,3 15.5,4.5 C17,6 18,8 18,10 C18,12 17,14 15.5,15.5 C14,17 12,18 12,18" />
      <path d="M12,2 C12,2 10,3 8.5,4.5 C7,6 6,8 6,10 C6,12 7,14 8.5,15.5 C10,17 12,18 12,18" />
      <path d="M4.5,10 H19.5" />
      <path d="M12,18 L12,22" />
      <path d="M10,22 H14" />
      <circle cx="12" cy="6" r="2" />
    </svg>
  );
}
