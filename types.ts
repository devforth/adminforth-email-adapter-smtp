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
   * Refuse to send over an unencrypted connection: when `secure` is `false`,
   * the connection must be upgraded with STARTTLS or sending fails, so
   * credentials and email content never go over the network in plain text.
   * Defaults to `true`. Set to `false` only for a trusted local relay or a dev
   * mail catcher (e.g. Mailpit) that has no TLS.
   */
  requireTLS?: boolean;

  /**
   * SMTP credentials. Omit for servers that accept mail without authentication.
   */
  auth?: {
    user: string;
    pass: string;
  };

  /**
   * How long to wait for the connection to the server to open, in milliseconds.
   * Defaults to `10000`.
   */
  connectionTimeout?: number;

  /**
   * How long to wait for the server's greeting once connected, in milliseconds.
   * Defaults to `10000`.
   */
  greetingTimeout?: number;

  /**
   * How long the connection may stay idle, waiting for the server to respond,
   * before sending fails, in milliseconds. Defaults to `60000`.
   */
  socketTimeout?: number;
}
