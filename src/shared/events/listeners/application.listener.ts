import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { MailService } from '../../mail/mail.service';

@Injectable()
export class ApplicationListener {
  constructor(private readonly mailService: MailService) {}

  @OnEvent('application.created')
  async handleApplicationCreated(payload: any) {
    await this.mailService.sendMail(
      payload.email,
      'Application Received',
      `Hello ${payload.name},\n\nThanks for applying for ${payload.jobTitle}.`,
    );
    console.log('📧 Confirmation email sent:', payload.email);
  }
}
