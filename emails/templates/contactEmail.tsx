// emails/templates/ContactEmail.tsx

interface ContactEmailProps {

  name: string;

  email: string;

  subject: string;

  message: string;
}

export default function ContactEmail({

  name,
  email,
  subject,
  message,

}: ContactEmailProps) {

  return (

    <div
      style={{
        fontFamily: "Arial",
        padding: "20px",
      }}
    >

      <h1>

        New Contact Message

      </h1>


      <p>

        <strong>Name:</strong>
        {" "}
        {name}

      </p>


      <p>

        <strong>Email:</strong>
        {" "}
        {email}

      </p>


      <p>

        <strong>Subject:</strong>
        {" "}
        {subject}

      </p>


      <div
        style={{
          background: "#f5f5f5",
          padding: "15px",
          borderRadius: "8px",
        }}
      >

        {message}

      </div>

    </div>
  );
}