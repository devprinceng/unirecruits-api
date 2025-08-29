import { Module } from '@nestjs/common';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { MailListener } from './listeners/mail.listener';
import { LoggingListener } from './listeners/logging.listener';

@Module({
  imports: [
    EventEmitterModule.forRoot({
      // optional configs:
      wildcard: true,
      delimiter: '.',
      newListener: false,
      removeListener: false,
      maxListeners: 10,
    }),
  ],
  providers: [MailListener, LoggingListener],
})
export class EventsModule {}
