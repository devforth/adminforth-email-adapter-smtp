import type { EmailAdapter } from "adminforth";
import nodemailer, { type Mail } from "nodemailer";
import type { AdapterOptions } from "./types.js";

const MAX_PORT = 65535;

// Nodemailer waits up to 2 min to connect and 10 min on an idle socket, which
// leaves the request that sends the email hanging when the server is unreachable.
const DEFAULT_CONNECTION_TIMEOUT_MS = 10_000;
const DEFAULT_GREETING_TIMEOUT_MS = 10_000;
const DEFAULT_SOCKET_TIMEOUT_MS = 60_000;

export default class EmailAdapterSmtp implements EmailAdapter {
  options: AdapterOptions;
  private transporter: Mail;

  constructor(options: AdapterOptions) {
    this.options = options;
    this.transporter = nodemailer.createTransport({
      host: options.host,
      port: options.port,
      secure: options.secure,
      requireTLS: options.requireTLS ?? true,
      auth: options.auth,
      connectionTimeout: options.connectionTimeout ?? DEFAULT_CONNECTION_TIMEOUT_MS,
      greetingTimeout: options.greetingTimeout ?? DEFAULT_GREETING_TIMEOUT_MS,
      socketTimeout: options.socketTimeout ?? DEFAULT_SOCKET_TIMEOUT_MS,
    });
  }

  async validate() {
    if (!this.options.host) {
      throw new Error("SMTP host is required");
    }
    const { port } = this.options;
    if (!Number.isInteger(port) || port < 1 || port > MAX_PORT) {
      throw new Error(`SMTP port must be an integer from 1 to ${MAX_PORT}, got ${port}`);
    }
    const { auth } = this.options;
    if (auth && (!auth.user || !auth.pass)) {
      throw new Error(
        "SMTP auth requires both user and pass; omit auth for servers that accept mail without authentication"
      );
    }
  }

  async sendEmail(
    from: string,
    to: string,
    text: string,
    html: string | undefined,
    subject: string
  ): Promise<{ error?: string; ok?: boolean }> {
    try {
      await this.transporter.sendMail({ from, to, subject, text, html });
      return { ok: true };
    } catch (error) {
      console.error("SMTP send error:", error);
      return { error: "Failed to send email", ok: false };
    }
  }
}
