import { whatsappUrl } from "@/lib/data";

export const metadata = { title: "Contacto" };

export default function Contacto() {
  return (
    <div className="container max-w-3xl py-16">
      <h1 className="text-3xl font-extrabold tracking-tight">Hablemos</h1>
      <p className="muted mt-3">
        ¿Buscas una pieza especial, quieres saber medidas o necesitas ayuda con un pedido? Escríbenos por WhatsApp y te respondemos.
      </p>
      <div className="card mt-8 p-8">
        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Abrir WhatsApp
        </a>
        <div className="muted mt-6 space-y-1 text-sm">
          <p>Email: hola@platafina.cl</p>
          <p>Horario: lunes a viernes, 9:00 a 18:00 (GMT-3)</p>
          <p>Envíos a todo Chile continental.</p>
        </div>
      </div>
    </div>
  );
}
