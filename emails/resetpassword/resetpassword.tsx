// emails/templates/ResetPasswordEmail.tsx

interface ResetPasswordEmailProps {

  email: string;

  url: string;
}

export default function ResetPasswordEmail({

  email,
  url,

}: ResetPasswordEmailProps) {

  return (

    <div
      style={{
        fontFamily: "Arial",
        padding: "20px",
      }}
    >

      <h1>

        Reset Your Password

      </h1>

      <p>

        Hello {email}

      </p>

      <p>

        Click below to reset
        your password.

      </p>

      <a
        href={url}
        style={{
          background: "black",
          color: "white",
          padding: "12px 20px",
          borderRadius: "8px",
          textDecoration: "none",
          display: "inline-block",
        }}
      >

        Reset Password

      </a>

    </div>
  );
}