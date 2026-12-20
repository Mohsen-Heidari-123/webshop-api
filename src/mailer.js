// Läser .env så att process.env.SMTP_HOST och de andra finns.
import "dotenv/config";

// nodemailer är biblioteket som skickar mejl.
import nodemailer from "nodemailer";

// transporter = "postbilen". Den vet vilken mejlserver den ska koppla upp mot.
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// Skickar orderbekräftelsen.
// lines är en lista med { name, price, quantity }.
export async function sendOrderConfirmation({ to, orderId, name, lines, total }) {
  // Gör om varje orderrad till en textrad, och lägg raderna under varandra.
  const rows = lines
    .map((line) => `${line.name} x ${line.quantity} = ${line.price * line.quantity} kr`)
    .join("\n");

  // Vi skickar vanlig text (inte HTML). Då kan inget som kunden skrivit
  // i formuläret köras som kod i mejlet.
  const text =
    `Hej ${name}!\n\n` +
    `Tack för din beställning hos GameZone.\n` +
    `Ordernummer: #${orderId}\n\n` +
    `${rows}\n\n` +
    `Totalt: ${total} kr\n\n` +
    `Hälsningar,\nGameZone`;

  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to,
    subject: `Orderbekräftelse #${orderId}`,
    text
  });
}