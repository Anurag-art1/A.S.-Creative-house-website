const iconPaths = {
  "physical-tech":
    "M9 3.75h6a2.25 2.25 0 0 1 2.25 2.25v12A2.25 2.25 0 0 1 15 20.25H9A2.25 2.25 0 0 1 6.75 18V6A2.25 2.25 0 0 1 9 3.75Zm3 13.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm-2.25-10.5h4.5",
  "digital-presence":
    "M3.75 5.25h16.5M5.25 5.25v12.75m13.5-12.75v12.75M3.75 18h16.5M8.25 9.75h7.5m-7.5 3h4.5",
  "creative-studio":
    "M4.5 7.5 12 3.75l7.5 3.75v9L12 20.25 4.5 16.5v-9Zm4.5 3.75h6m-6 3h6"
};

export default function ServiceIcon({ type }) {
  return (
    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-primary text-brand-accent">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="h-6 w-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d={iconPaths[type] || iconPaths["digital-presence"]}
        />
      </svg>
    </span>
  );
}
