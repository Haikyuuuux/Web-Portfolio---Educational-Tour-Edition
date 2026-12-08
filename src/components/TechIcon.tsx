interface TechIconProps {
  id: string
  className?: string
}

export function TechIcon({ id, className = 'h-6 w-6' }: TechIconProps) {
  switch (id) {
    case 'js':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={className}
          fill="none"
        >
          <rect
            x="2.5"
            y="2.5"
            width="19"
            height="19"
            rx="3.5"
            fill="#FACC15"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="0.9"
          />
          <path
            d="M12.2 11.4v5.1c0 1.4-.76 2.15-2.06 2.15-.98 0-1.66-.48-2.04-1.22l1.24-.75c.22.38.45.65.87.65.43 0 .68-.2.68-.86v-5.07h1.31zm5.95 5.1c0 1.38-1.08 2.15-2.67 2.15-1.36 0-2.28-.6-2.74-1.48l1.24-.73c.32.53.72.88 1.46.88.65 0 1.07-.3 1.07-.75 0-.52-.43-.72-1.22-1.06l-.46-.2c-1.33-.56-2.18-1.26-2.18-2.66 0-1.32 1.01-2.32 2.57-2.32 1.12 0 1.93.39 2.5 1.38l-1.21.77c-.27-.47-.58-.69-1.08-.69-.5 0-.82.31-.82.72 0 .5.32.71 1.06 1.03l.46.2c1.56.66 2.03 1.35 2.03 2.75z"
            fill="#111827"
          />
        </svg>
      )

    case 'ts':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={className}
          fill="none"
        >
          <rect
            x="2.5"
            y="2.5"
            width="19"
            height="19"
            rx="3.5"
            fill="#3178C6"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="0.9"
          />
          <path
            d="M12.4 11.9H10v6.6H8.45v-6.6H6.1v-1.32h6.3v1.32zm6.45 4.44c0 1.45-1.1 2.26-2.82 2.26-1.15 0-2.16-.37-2.72-.94v-1.5c.66.62 1.56 1.08 2.56 1.08.84 0 1.36-.34 1.36-.88 0-.57-.42-.84-1.46-1.27-1.42-.58-2.35-1.25-2.35-2.62 0-1.35 1.05-2.25 2.66-2.25.98 0 1.85.26 2.4.69v1.45c-.62-.48-1.42-.8-2.24-.8-.74 0-1.22.31-1.22.82 0 .52.39.79 1.42 1.22 1.48.62 2.41 1.27 2.41 2.65z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'tailwind':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={className}
          fill="none"
        >
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.16 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.16 9.47 12 7 12z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'react':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={className}
          fill="none"
        >
          <circle cx="12" cy="12" r="2.1" fill="#FFFFFF" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.4"
            ry="3.7"
            stroke="#FFFFFF"
            strokeWidth="1.3"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.4"
            ry="3.7"
            transform="rotate(60 12 12)"
            stroke="#FFFFFF"
            strokeWidth="1.3"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.4"
            ry="3.7"
            transform="rotate(120 12 12)"
            stroke="#FFFFFF"
            strokeWidth="1.3"
          />
        </svg>
      )

    case 'nextjs':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={className}
          fill="none"
        >
          <circle
            cx="12"
            cy="12"
            r="9.2"
            fill="#0A0D14"
            stroke="#FFFFFF"
            strokeWidth="1.3"
          />
          <path
            d="M8.7 16.2V8.2l7.8 9.8"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.3 8.2v5.4"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'java':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={className}
          fill="none"
        >
          <path
            d="M9.6 3.5c1.1 1.1-1.3 2-.2 3.3M13.2 2.8c1.3 1.2-1.4 2.3-.1 3.7"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M6.5 9.2h9.2v4.1a4.6 4.6 0 0 1-9.2 0V9.2z"
            fill="rgba(255,255,255,0.16)"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M15.7 10.2h1.6a1.7 1.7 0 0 1 0 3.4h-1.6"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M5.2 19.6c3.8.9 8.8.9 12.6 0"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'php':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={className}
          fill="none"
        >
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="6"
            fill="#4F5B93"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="1.1"
          />
          <text
            x="12"
            y="14.3"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.5"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fontStyle="italic"
          >
            php
          </text>
        </svg>
      )

    case 'python':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={className}
          fill="none"
        >
          <path
            d="M11.9 3C9.4 3 9.7 4.1 9.7 4.1l.01 1.9h4.45v.6H7.8S5 6.3 5 10.4c0 4.1 2.4 3.9 2.4 3.9h1.45v-1.9s-.08-2.4 2.35-2.4h4.1s2.25.04 2.25-2.2V4.9S17.9 3 11.9 3zm-2 1.25a.65.65 0 1 1 0 1.3.65.65 0 0 1 0-1.3z"
            fill="#60A5FA"
          />
          <path
            d="M12.1 21c2.5 0 2.2-1.1 2.2-1.1l-.01-1.9H9.84v-.6h6.36S19 17.7 19 13.6c0-4.1-2.4-3.9-2.4-3.9h-1.45v1.9s.08 2.4-2.35 2.4H8.7s-2.25-.04-2.25 2.2v2.9S6.1 21 12.1 21zm2-1.25a.65.65 0 1 1 0-1.3.65.65 0 0 1 0 1.3z"
            fill="#FACC15"
          />
        </svg>
      )

    case 'mysql':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={className}
          fill="none"
        >
          <path
            d="M4.2 16.4c1.3-3.6 3.8-6.9 7.6-8.4 1.3-.5 2.8-.6 4.1-.2-.6-.9-1.2-1.8-1.5-2.8 1.5.5 2.7 1.4 3.5 2.7 1.2.6 2 1.7 2.1 3.1-1.3-.3-2.5-.2-3.5.3-1.4.7-2.1 2-2.2 3.5.9-.5 1.8-.6 2.8-.4-.9 1.2-2.2 1.9-3.7 1.9-1.1 0-2-.3-2.9-.9-1.6.5-3.6 1.4-4.6 3-.6.1-1.2-.5-1.7-1.8z"
            fill="#FFFFFF"
          />
          <circle cx="16.8" cy="9.7" r="0.65" fill="#0C0504" />
        </svg>
      )

    case 'firebase':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={className}
          fill="none"
        >
          <path
            d="M6.2 16.9L8.4 4.1c.1-.5.8-.7 1.1-.2l2.4 4.5 2.8-2.7c.4-.4 1-.2 1.1.3l2 10.9-5.8 3.3-5.8-3.3z"
            fill="#FBBF24"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="0.7"
            strokeLinejoin="round"
          />
          <path
            d="M6.2 16.9l6-11.5c.2-.4.8-.4 1 0l4.6 11.5-5.8 3.3-5.8-3.3z"
            fill="#FB923C"
            opacity="0.88"
          />
          <path
            d="M6.2 16.9l8.5-7.6c.4-.3 1-.1 1.1.4l2 7.2-5.8 3.3-5.8-3.3z"
            fill="#FDE047"
            opacity="0.92"
          />
        </svg>
      )

    default:
      return null
  }
}
