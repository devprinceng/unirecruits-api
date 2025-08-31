import { Module } from '@nestjs/common';
import { ApplicationListener } from './listeners/application.listener';
import { LoggingListener } from './listeners/logging.listener';
import { MailModule } from '../mail/mail.module';

@Module({
  imports: [MailModule],
  providers: [ApplicationListener, LoggingListener],
  exports: [], // listeners are auto-wired by @OnEvent, no need to export
})
export class EventsModule {}
