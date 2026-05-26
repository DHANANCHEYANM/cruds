// emails/templates/WelcomeEmail.tsx

interface WelcomeEmailProps {

  username: string;
}

export default function WelcomeEmail({

  username,

}: WelcomeEmailProps) {

  return (

    <div
      style={{
        fontFamily: "Arial",
        padding: "20px",
      }}
    >

      <h1>

        Welcome {username} 🎉

      </h1>

      <p>

        Thank you for registering
        in our application.

      </p>

    </div>
  );
}