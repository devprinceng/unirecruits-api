// import { OnEvent } from '@nestjs/event-emitter';
// import { Injectable } from '@nestjs/common';
// import { MailService } from '../mail.service';

// @Injectable()
// export class MailListener {
//   constructor(private readonly mailService: MailService) {}

//   @OnEvent('application.created')
//   async handleApplicationCreated(payload: { email: string; name: string }) {
//     console.log(`Sending email to ${payload.email}...`);

//     await this.mailService.sendApplicationConfirmation(
//       payload.email,
//       payload.name,
//     );
//   }
// }
// user.listener.ts
import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class MailListener {
  constructor(private readonly mailerService: MailerService) {}

  @OnEvent('user.registered')
  async handleUserRegisteredEvent(payload: any) {
    console.log('📩 User Registered Event:', payload);

    await this.mailerService.sendMail({
      to: payload.email,
      subject: 'Welcome!',
      text: `Hello ${payload.name}, welcome aboard!`,
      html: `<b>Hello ${payload.name}</b>, welcome aboard!`,
    });
  }
}
