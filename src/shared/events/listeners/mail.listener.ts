import { OnEvent } from '@nestjs/event-emitter';
import { Injectable } from '@nestjs/common';

@Injectable()
export class MailListener {
  @OnEvent('application.created') // 👈 listens to application created events
  handleApplicationCreated(payload: { email: string; name: string }) {
    console.log(`Sending email to ${payload.email}...`);

    // here you can hook Nodemailer
    // this.mailService.sendApplicationConfirmation(payload.email, payload.name);
  }
}
