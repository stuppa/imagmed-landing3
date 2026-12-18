/** @jsxRuntime automatic @jsxImportSource react */
// Aviso a quien agregan al equipo del admin. Mismo lenguaje que Cotizacion.tsx (fondo negro, etiquetas espaciadas, título
// delgado con una palabra en cursiva azul). No lleva la contraseña: esa la pasa quien lo agregó por otro medio.
import { Body, Button, Container, Head, Heading, Html, Img, Link, Preview, Section, Text, render } from '@react-email/components';
import type { CSSProperties } from 'react';
import { ORIGEN } from '../lib/cotizacion';

const NEGRO = '#03060D';
const NOCHE = '#071226';
const MARCA = '#0066DD';
const MARCA_CLARO = '#4D94E7';
const SUAVE = '#9AA4B5';
const LINEA = '#1C2638';

const etiqueta: CSSProperties = {
  margin: 0,
  color: MARCA_CLARO,
  fontSize: 12,
  lineHeight: 1.4,
  fontWeight: 600,
  letterSpacing: 2,
  textTransform: 'uppercase',
};
const parrafo: CSSProperties = { margin: '12px 0 0', color: SUAVE, fontSize: 16, lineHeight: 1.5 };
const blanco: CSSProperties = { color: '#ffffff', fontWeight: 600 };

export interface DatosInvitacion {
  correo: string;
  rol: 'super' | 'miembro';
  /** Correo de quien lo agregó, si se conoce: a quien pedirle la contraseña. */
  quien?: string;
}

const PUEDE = {
  miembro: 'editar productos, campañas y el resto del contenido del sitio',
  super: 'editar todo el contenido y, además, agregar o quitar miembros del equipo',
};

export default function Invitacion(d: DatosInvitacion) {
  const pasos = [
    <>
      Entra con este correo: <span style={blanco}>{d.correo}</span>.
    </>,
    <>
      Usa la contraseña que te comparta {d.quien ? <span style={blanco}>{d.quien}</span> : 'quien te agregó'}. Por
      seguridad no viaja en este correo.
    </>,
    <>
      La primera vez registrarás la verificación en dos pasos con una app como Google Authenticator: tenla a la mano en
      tu celular.
    </>,
  ];
  return (
    <Html lang="es">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="dark" />
        <meta name="supported-color-schemes" content="dark" />
        <link
          href="https://fonts.googleapis.com/css2?family=Source+Sans+3:ital,wght@0,300;0,400;0,600;0,700;1,700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <Preview>Te agregaron al panel de administración de imagmed.com</Preview>
      <Body style={{ margin: 0, background: NEGRO }}>
        <Container
          style={{
            maxWidth: 600,
            padding: '0 16px',
            color: '#ffffff',
            fontFamily: "'Source Sans 3','Segoe UI',Helvetica,Arial,sans-serif",
          }}
        >
          <Section style={{ padding: '32px 0 24px', borderBottom: `1px solid ${LINEA}` }}>
            <Img
              src={`${ORIGEN}/logo-correo.png`}
              width="140"
              height="32"
              alt="IMAGMED"
              style={{ color: '#ffffff', fontSize: 22, fontWeight: 700, letterSpacing: 2 }}
            />
          </Section>

          <Section style={{ padding: '40px 0 0' }}>
            <Text style={etiqueta}>Panel de administración</Text>
            <Heading
              as="h1"
              style={{ margin: '16px 0 0', color: '#ffffff', fontSize: 36, fontWeight: 300, lineHeight: 1.1 }}
            >
              Te agregaron al <em style={{ color: MARCA_CLARO, fontWeight: 700 }}>equipo</em>.
            </Heading>
            <Text style={{ ...parrafo, fontSize: 17 }}>
              Ahora eres <span style={blanco}>{d.rol === 'super' ? 'super admin' : 'miembro'}</span> del sitio
              imagmed.com: puedes {PUEDE[d.rol]}.
            </Text>
          </Section>

          <Section style={{ padding: '28px 0 0' }}>
            <Section style={{ background: NOCHE, border: `1px solid ${LINEA}`, borderLeft: `3px solid ${MARCA}` }}>
              <Section style={{ padding: '20px 24px 22px' }}>
                <Text style={etiqueta}>Para entrar</Text>
                {pasos.map((p, i) => (
                  <Text key={i} style={{ ...parrafo, color: '#ffffff', fontWeight: 400 }}>
                    <span style={{ color: MARCA_CLARO, fontWeight: 700 }}>{i + 1}.</span> {p}
                  </Text>
                ))}
              </Section>
            </Section>
          </Section>

          <Section style={{ padding: '28px 0 0' }}>
            <Button
              href={`${ORIGEN}/admin/entrar`}
              style={{
                padding: '15px 24px',
                background: MARCA,
                color: '#ffffff',
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: 2,
                textTransform: 'uppercase',
              }}
            >
              Entrar al panel
            </Button>
          </Section>

          <Section style={{ padding: '36px 0 40px' }}>
            <Text
              style={{ margin: 0, paddingTop: 24, borderTop: `1px solid ${LINEA}`, color: SUAVE, fontSize: 13, lineHeight: 1.6 }}
            >
              Si no esperabas este correo, ignóralo: sin la contraseña nadie entra con tu cuenta.
              <br />
              <span style={{ letterSpacing: 2, textTransform: 'uppercase' }}>IMAGMED Nacional</span> ·{' '}
              <Link href={ORIGEN} style={{ color: SUAVE }}>
                imagmed.com
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export const htmlInvitacion = (d: DatosInvitacion) => render(<Invitacion {...d} />);
