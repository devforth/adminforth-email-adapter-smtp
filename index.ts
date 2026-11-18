import type { EmailAdapter } from "adminforth";
import nodemailer, { type Mail } from "nodemailer";
import type { AdapterOptions } from "./types.js";

export default class EmailAdapterSmtp implements EmailAdapter {
  options: AdapterOptions;
  private transporter: Mail;

  constructor(options: AdapterOptions) {
    this.options = options;
    this.transporter = nodemailer.createTransport({
      host: options.host,
      port: options.port,
      secure: options.secure,
      auth: options.auth,
    });
  }

  async validate() {
    if (!this.options.host) {
      throw new Error("SMTP host is required");
    }
    if (!this.options.port) {
      throw new Error("SMTP port is required");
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
      return { error: error.message, ok: false };
    }
  }
}
