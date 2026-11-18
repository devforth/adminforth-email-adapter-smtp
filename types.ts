export interface AdapterOptions {
  /**
   * SMTP server hostname, e.g. `smtp.gmail.com`.
   */
  host: string;

  /**
   * SMTP server port, usually `587` (STARTTLS) or `465` (implicit TLS).
   */
  port: number;

  /**
   * Open the connection over TLS right away. When `false`, the connection is
   * upgraded with STARTTLS if the server supports it.
   * Defaults to `true` for port `465` and `false` for any other port.
   */
  secure?: boolean;

  /**
   * SMTP credentials. Omit for servers that accept mail without authentication.
   */
  auth?: {
    user: string;
    pass: string;
  };
}
